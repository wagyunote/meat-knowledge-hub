#!/usr/bin/env python3
"""Fetch MLA Weekly cattle and sheep market wrap -> data/au-beef.json.

MLA publishes the wrap most Fridays at a date-pattern URL:
  /news-and-events/industry-news/DDMMYYYYweekly-cattle-and-sheep-market-wrap/
We probe the last 28 days for the newest one and parse the cattle
indicator sentences (price in cents/kg liveweight, week-on-week %).
These are general cattle indicators, NOT wagyu-specific prices.
"""
import html, json, re, urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDICATORS = [
    "Eastern Young Cattle Indicator", "National Young Cattle Indicator",
    "Restocker Yearling Steer Indicator", "Restocker Yearling Heifer Indicator",
    "Feeder Steer Indicator", "Feeder Heifer Indicator",
    "Heavy Steer Indicator", "Processor Cow Indicator",
]

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 MeatKnowledgeHub/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "ignore")

def clean(s):
    s = re.sub(r"<script.*?</script>", "", s, flags=re.S)
    s = re.sub(r"<style.*?</style>", "", s, flags=re.S)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(re.sub(r"\s+", " ", s))
    # MLA HTML splits digits with spaces: "62 3 ¢" -> "623¢", "3 ,04 3" -> "3,043"
    s = re.sub(r"(\d) (\d)", r"\1\2", s)
    s = re.sub(r"(\d) (\d)", r"\1\2", s)
    s = s.replace(" ,", ",").replace("¢ /kg", "¢/kg").replace("¢/ kg", "¢/kg")
    s = re.sub(r"(\d) ¢", r"\1¢", s)
    s = re.sub(r"(\d)\. (\d)", r"\1.\2", s)
    return s

def main():
    found = None
    for back in range(0, 28):
        d = date.today() - timedelta(days=back)
        url = (f"https://www.mla.com.au/news-and-events/industry-news/"
               f"{d:%d%m%Y}weekly-cattle-and-sheep-market-wrap/")
        try:
            page = fetch(url)
        except Exception:
            continue
        if "Cattle market" in clean(page):
            found = (d, url, clean(page))
            break
    if not found:
        raise SystemExit("MLA weekly wrap not found in last 28 days")
    pub_date, url, text = found
    cattle = text.split("Cattle market", 1)[1].split("Sheep market", 1)[0]
    rows = []
    for name in INDICATORS:
        # "The Feeder Steer Indicator fell 3% to 535¢/kg lwt" / "lifted 0.6% to 623¢/kg"
        m = re.search(re.escape(name) + r"[^¢]*?(lifted|rose|increased|fell|eased|dropped|declined|steady|stable|firm)[^¢]*?(\d[\d,]*)\s*¢/kg\s*(liveweight|lwt|carcase weight|cwt)?", cattle)
        if not m:
            m2 = re.search(re.escape(name) + r"[^¢]*?(\d[\d,]*)\s*¢/kg\s*(liveweight|lwt|carcase weight|cwt)?", cattle)
            if not m2:
                continue
            rows.append({"indicator": name, "price": int(m2.group(1).replace(",", "")),
                         "changePct": None, "unit": "¢/kg cwt" if (m2.group(2) or "").startswith(("carcase", "cwt")) else "¢/kg lwt"})
            continue
        pct = re.search(re.escape(name) + r"[^¢]*?([\d.]+)\s*%", cattle)
        change = float(pct.group(1)) if pct else None
        if change is not None and m.group(1) in ("fell", "eased", "dropped", "declined"):
            change = -change
        rows.append({"indicator": name, "price": int(m.group(2).replace(",", "")),
                     "changePct": change,
                     "unit": "¢/kg cwt" if (m.group(3) or "").startswith(("carcase", "cwt")) else "¢/kg lwt"})
    yard = re.search(r"cattle yarding\s*s[^¢]*?([\d,]+) head", cattle)
    if len(rows) < 2:
        raise SystemExit(f"MLA parse too few indicators: {rows}")
    data = {
        "publishedAt": pub_date.isoformat(), "updatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "Meat & Livestock Australia (MLA) Weekly cattle and sheep market wrap",
        "sourceUrl": url, "unit": "澳分/公斤（¢/kg，活重 lwt 或屠體重 cwt）",
        "yardings": int(yard.group(1).replace(",", "")) if yard else None,
        "rows": rows,
    }
    for dest in (ROOT/"data"/"au-beef.json", ROOT/"public"/"data"/"au-beef.json"):
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"au-beef: {pub_date} {len(rows)} indicators yardings={data['yardings']}")

if __name__ == "__main__":
    main()
