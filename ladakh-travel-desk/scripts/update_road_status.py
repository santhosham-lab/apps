#!/usr/bin/env python3
"""Refresh Ladakh road status from official district/PWD pages.

Only explicit, recent official status values are promoted to Open/Closed/Limited.
Blank, stale, missing, or inaccessible source data remains Unverified.
"""
import json
import re
import urllib.request
from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from pathlib import Path

PWD_URL = "https://pwd.ladakh.gov.in/home"
HP_URL = "https://hplahaulspiti.nic.in/road-status/"
OUT = Path("ladakh-travel-desk/data/road-status.json")
ROUTES = [
    ("Leh – Srinagar NH-1", ["leh-srinagar", "srinagar-leh"]),
    ("Leh – Manali route", ["leh-manali", "manali-leh"]),
    ("Leh – Nubra Valley (Khardung La)", []),
    ("Leh – Pangong (Chang La)", []),
    ("Leh – Tso Moriri", []),
    ("Kargil – Zanskar", ["kargil-zanskar", "kargil-zanskar"]),
]

class Tables(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tables, self.table, self.row, self.cell = [], None, None, None
    def handle_starttag(self, tag, attrs):
        if tag == "table":
            self.table = []
        elif tag == "tr" and self.table is not None:
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = []
    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)
    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None:
            self.row.append(" ".join(" ".join(self.cell).split()))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            if self.row:
                self.table.append(self.row)
            self.row = None
        elif tag == "table" and self.table is not None:
            self.tables.append(self.table)
            self.table = None

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "LadakhTravelDesk/1.0 (official public status checker)"})
    with urllib.request.urlopen(req, timeout=25) as response:
        return response.read().decode("utf-8", "replace")

def norm(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def parse_date(value):
    value = value.strip()
    for fmt in ("%d-%m-%Y", "%d.%m.%Y", "%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(value, fmt).replace(tzinfo=timezone.utc)
        except ValueError:
            pass
    return None

def status_value(value):
    s = value.strip().lower()
    if re.search(r"\b(closed|shut|blocked)\b", s):
        return "Closed"
    if re.search(r"\b(restricted|limited|partially open|one way)\b", s):
        return "Limited"
    if re.search(r"\b(open|through traffic allowed)\b", s):
        return "Open"
    return "Unverified"

now = datetime.now(timezone.utc)
checked = now.isoformat(timespec="seconds").replace("+00:00", "Z")
route_records = {name: {"name": name, "status": "Unverified", "detail": "No recent official status has been published for this route.", "sourceName": "Ladakh Public Works Department", "sourceUrl": PWD_URL, "publishedAt": None} for name, _ in ROUTES}
sources = []

try:
    html = fetch(PWD_URL)
    parser = Tables()
    parser.feed(html)
    found = False
    for table in parser.tables:
        if not table:
            continue
        headers = [norm(x) for x in table[0]]
        road_col = next((i for i, x in enumerate(headers) if "road" in x or "highway" in x or "passes" in x), None)
        status_col = next((i for i, x in enumerate(headers) if "status" in x), None)
        date_col = next((i for i, x in enumerate(headers) if "date" in x or "updated" in x), None)
        if road_col is None or status_col is None:
            continue
        found = True
        for row in table[1:]:
            if max(road_col, status_col) >= len(row):
                continue
            road_name = row[road_col]
            status_text = row[status_col]
            published = row[date_col] if date_col is not None and date_col < len(row) else ""
            dt = parse_date(published)
            normalized = norm(road_name)
            for target, aliases in ROUTES:
                if aliases and any(alias in normalized or normalized in alias for alias in aliases):
                    rec = route_records[target]
                    rec["publishedAt"] = published or None
                    value = status_value(status_text)
                    fresh = bool(dt and now - dt <= timedelta(hours=72))
                    if value != "Unverified" and fresh:
                        rec["status"] = value
                        rec["detail"] = "Official PWD road-status table: " + status_text
                    elif value != "Unverified" and not fresh:
                        rec["detail"] = "Official page has a status, but its dated update is older than 72 hours; not treated as current."
                    else:
                        rec["detail"] = "Official PWD table lists this road but does not publish a readable current status."
                    break
    sources.append({"name": "Ladakh PWD", "url": PWD_URL, "checked": checked, "ok": True, "tableFound": found, "note": "Only explicit status values dated within 72 hours are treated as current." if found else "Road-status table not detected; statuses remain unverified."})
except Exception as exc:
    sources.append({"name": "Ladakh PWD", "url": PWD_URL, "checked": checked, "ok": False, "note": "Could not fetch official page: " + str(exc)[:180]})

try:
    hp_html = fetch(HP_URL)
    hp_parser = Tables()
    hp_parser.feed(hp_html)
    # This page's published footer date is extracted, but not used as live status unless fresh.
    match = re.search(r"Last Updated:\s*([0-9.\-/]+)", re.sub(r"<[^>]+>", " ", hp_html), re.I)
    hp_date = match.group(1) if match else None
    hp_dt = parse_date(hp_date) if hp_date else None
    fresh = bool(hp_dt and now - hp_dt <= timedelta(hours=72))
    sources.append({"name": "Lahaul–Spiti District Administration", "url": HP_URL, "checked": checked, "ok": True, "publishedAt": hp_date, "fresh": fresh, "note": "Official page is current." if fresh else "Official page is stale; its listed route statuses are not used as current travel advice."})
except Exception as exc:
    sources.append({"name": "Lahaul–Spiti District Administration", "url": HP_URL, "checked": checked, "ok": False, "note": "Could not fetch official page: " + str(exc)[:180]})

payload = {"checkedAt": checked, "refreshIntervalMinutes": 30, "routes": list(route_records.values()), "sources": sources}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps({"checkedAt": checked, "routes": payload["routes"], "sources": sources}, ensure_ascii=False))
