#!/usr/bin/env python3
"""Fetch ALIC weekly wagyu calf price flash report and write data/calf.json.

Source index: https://www.alic.go.jp/operation/livestock/calf-trade.html
The index links one PDF per fiscal year (/content/<id>.pdf, id changes on
update). The PDF lists ~58 markets in 6-row blocks with 4 monthly columns;
we take the latest month column that has prices.
Requires pdftotext (poppler-utils).
"""
import json
import re
import subprocess
import sys
import tempfile
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

INDEX_URL = "https://www.alic.go.jp/operation/livestock/calf-trade.html"
UA = {"User-Agent": "MeatKnowledgeHub/1.0 (+https://wagyunote.github.io/meat-knowledge-hub/)"}
ROOT = Path(__file__).resolve().parent.parent


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as res:
        return res.read()


def find_pdf_url() -> str:
    html = fetch(INDEX_URL).decode("shift_jis", "ignore")
    # first /content/<digits>.pdf link whose anchor text mentions 子牛の取引状況
    for m in re.finditer(r'href="([^"]*?/content/\d+\.pdf)"[^>]*>(.*?)</a>', html, re.S):
        if "子牛の取引状況" in re.sub(r"<[^>]+>", "", m.group(2)):
            href = m.group(1)
            return href if href.startswith("http") else "https://www.alic.go.jp" + (
                href if href.startswith("/") else "/" + href
            )
    raise SystemExit("calf PDF link not found on ALIC index page")


def pdf_words(pdf_bytes: bytes):
    """Return list of pages; each page is list of (x, y, text) words."""
    with tempfile.NamedTemporaryFile(suffix=".pdf") as f:
        f.write(pdf_bytes)
        f.flush()
        out = subprocess.run(
            ["pdftotext", "-bbox", f.name, "-"], capture_output=True, check=True
        ).stdout.decode("utf-8", "ignore")
    pages = []
    for page in re.split(r"<page\b", out)[1:]:
        words = [
            (float(m.group(1)), float(m.group(2)), m.group(3))
            for m in re.finditer(
                r'<word xMin="([\d.]+)" yMin="([\d.]+)"[^>]*>([^<]+)</word>', page
            )
        ]
        pages.append(words)
    return pages


def parse(pages):
    published = None
    month_cols = None  # list of (label, x_center)
    markets = []
    for words in pages:
        # group words into lines by y (tolerance 3pt)
        lines = []
        for x, y, t in sorted(words, key=lambda w: (w[1], w[0])):
            if lines and abs(lines[-1][0] - y) <= 3:
                lines[-1][1].append((x, t))
            else:
                lines.append([y, [(x, t)]])
        for _, ws in lines:
            ws.sort()
            text = "".join(t for _, t in ws)
            m = re.search(r"(\d{4})年(\d{1,2})月(\d{1,2})日公開", text)
            if m:
                published = f"{m.group(1)}-{int(m.group(2)):02d}-{int(m.group(3)):02d}"
            headers = [(x, t) for x, t in ws if re.fullmatch(r"\d{1,2}月開催分", t)]
            if len(headers) >= 2:
                month_cols = [(t, x) for x, t in headers]
        if not month_cols:
            continue
        # column boundaries: midpoints between header x positions
        bounds = [0] + [
            (month_cols[i][1] + month_cols[i + 1][1]) / 2
            for i in range(len(month_cols) - 1)
        ] + [10**9]

        def col_of(x):
            for i in range(len(month_cols)):
                if bounds[i] <= x < bounds[i + 1]:
                    return i
            return None

        # walk lines, collect 6-row market blocks keyed by row labels
        current = None
        for _, ws in lines:
            ws.sort()
            text = "".join(t for _, t in ws)
            label = None
            for key in ("開催日", "平均価格前回増減率", "平均価格", "上場頭数", "取引頭数", "成立率"):
                if key in text:
                    label = key
                    break
            if label is None:
                continue
            if label == "開催日":
                if current:
                    markets.append(current)
                current = {"prefecture": "", "market": "", "cols": [{} for _ in month_cols]}
            if current is None:
                continue
            # prefecture / market name sit left of the item label
            left = [t for x, t in ws if x < 150 and t not in ("市場名", "項目")]
            for t in left:
                if re.search(r"(都|道|府|県)$", t) and "家畜市場" not in t:
                    current["prefecture"] = t
                elif "家畜市場" in t:
                    current["market"] = t
            for x, t in ws:
                if x < 260:  # label zone
                    continue
                c = col_of(x)
                if c is not None:
                    current["cols"][c][label] = t
        if current:
            markets.append(current)
    return published, month_cols, markets


def num(s):
    if s is None:
        return None
    s = s.replace(",", "").replace("#DIV/0!", "")
    try:
        return float(s)
    except ValueError:
        return None


def main():
    pdf_url = find_pdf_url()
    published, month_cols, markets = parse(pdf_words(fetch(pdf_url)))
    if not markets:
        raise SystemExit("no markets parsed from ALIC PDF")
    # latest month column with at least 5 prices
    latest = None
    for i in range(len(month_cols) - 1, -1, -1):
        if sum(1 for mk in markets if num(mk["cols"][i].get("平均価格"))) >= 5:
            latest = i
            break
    if latest is None:
        raise SystemExit("no month column with prices")
    rows = []
    for mk in markets:
        col = mk["cols"][latest]
        price = num(col.get("平均価格"))
        if price is None or not mk["market"]:
            continue
        prev_date = None
        for j in range(latest - 1, -1, -1):
            if num(mk["cols"][j].get("平均価格")) is not None:
                prev_date = mk["cols"][j].get("開催日")
                break
        rows.append(
            {
                "prefecture": mk["prefecture"],
                "market": mk["market"],
                "date": col.get("開催日", ""),
                "price": int(price),
                "changePct": num(col.get("平均価格前回増減率")),
                "listed": int(num(col.get("上場頭数")) or 0),
                "traded": int(num(col.get("取引頭数")) or 0),
                "successRate": num(col.get("成立率")),
                "prevDate": prev_date,
            }
        )
    if len(rows) < 5:
        raise SystemExit(f"too few calf rows parsed: {len(rows)}")
    total_traded = sum(r["traded"] for r in rows)
    weighted = round(sum(r["price"] * r["traded"] for r in rows) / total_traded) if total_traded else None
    data = {
        "publishedAt": published,
        "month": month_cols[latest][0],
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "独立行政法人 農畜産業振興機構（ALIC）主要な家畜市場における子牛の取引状況（黒毛和種）（速報）",
        "sourceUrl": INDEX_URL,
        "pdfUrl": pdf_url,
        "unit": "千円/頭（消費税込み・速報値）",
        "weightedAverage": weighted,
        "totalTraded": total_traded,
        "rows": rows,
    }
    for dest in (ROOT / "data" / "calf.json", ROOT / "public" / "data" / "calf.json"):
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"calf: {len(rows)} markets, {data['month']}, published {published}, weighted avg {weighted} 千円/頭")


if __name__ == "__main__":
    main()
