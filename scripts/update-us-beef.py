#!/usr/bin/env python3
"""Fetch USDA AMS National Daily Boxed Beef Cutout (LM_XB403, PM) -> data/us-beef.json.
Requires pdftotext (poppler-utils)."""
import json, re, subprocess, tempfile, urllib.request
from datetime import datetime, timezone
from pathlib import Path

URL = "https://www.ams.usda.gov/mnreports/ams_2453.pdf"
ROOT = Path(__file__).resolve().parent.parent
PRIMALS = ["Rib", "Chuck", "Round", "Loin", "Brisket", "Short Plate", "Flank"]

def main():
    req = urllib.request.Request(URL, headers={"User-Agent": "MeatKnowledgeHub/1.0"})
    pdf = urllib.request.urlopen(req, timeout=60).read()
    with tempfile.NamedTemporaryFile(suffix=".pdf") as f:
        f.write(pdf); f.flush()
        text = subprocess.run(["pdftotext", "-layout", f.name, "-"],
                              capture_output=True, check=True).stdout.decode("utf-8", "ignore")
    m = re.search(r"Agricultural Marketing Service\s+(\w+ \d{1,2}, \d{4})", text)
    date = datetime.strptime(m.group(1), "%B %d, %Y").date().isoformat()
    def pair(label):
        m = re.search(re.escape(label) + r":?\s+(-?[\d.]+)\s+(-?[\d.]+)", text)
        return (float(m.group(1)), float(m.group(2))) if m else (None, None)
    choice, select = pair("Current Cutout Values")
    ch_chg, se_chg = pair("Change from prior day")
    spread = float(re.search(r"Choice/Select spread:\s+([\d.]+)", text).group(1))
    loads = int(re.search(r"Total Load Count[^:]*:\s+(\d+)", text).group(1))
    primals = []
    for p in PRIMALS:
        c, s = pair(f"Primal {p}")
        if c is not None:
            primals.append({"primal": p, "choice": c, "select": s})
    if choice is None or len(primals) < 5:
        raise SystemExit("USDA cutout parse failed")
    data = {
        "date": date, "updatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "USDA Agricultural Marketing Service, National Daily Boxed Beef Cutout (LM_XB403, PM)",
        "sourceUrl": URL, "unit": "USD/cwt（美元/100磅）",
        "choice": choice, "select": select,
        "choiceChange": ch_chg, "selectChange": se_chg,
        "spread": spread, "totalLoads": loads, "primals": primals,
    }
    for dest in (ROOT/"data"/"us-beef.json", ROOT/"public"/"data"/"us-beef.json"):
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"us-beef: {date} Choice {choice} Select {select} spread {spread}")

if __name__ == "__main__":
    main()
