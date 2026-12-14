"""Posting queue: decide which rendered video goes to which account, and when.

The code is the planner; an agent (Claude with the Metricool connector, or a
future REST client) is the publisher:

  python -m autoedit queue            -> posting/queue.json (what to post, when)
  python -m autoedit payload <id> --media-url URL
                                      -> Metricool `info` JSON for that post
  python -m autoedit mark <id> --metricool-id N [--media-url URL] [--draft]
                                      -> record it in posting/ledger.json

The ledger is the source of truth: a video already in it is never queued again,
and new slots are placed after the last scheduled post of that account.
"""
from __future__ import annotations

import json
import tomllib
from datetime import date, datetime, time, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

from .config import load

REPO = Path(__file__).resolve().parent.parent
POSTING = REPO / "posting"
ACCOUNTS = REPO / "accounts.toml"
QUEUE = POSTING / "queue.json"
LEDGER = POSTING / "ledger.json"

THREADS_MAX = 500


def load_accounts() -> tuple[str, dict]:
    if not ACCOUNTS.exists():
        raise FileNotFoundError("accounts.toml tidak wujud (salin dari accounts.example.toml)")
    data = tomllib.loads(ACCOUNTS.read_text(encoding="utf-8"))
    tz = data.get("timezone", "Asia/Kuala_Lumpur")
    accts = data.get("akaun", {})
    for name, a in accts.items():
        if not a.get("brand_id"):
            raise ValueError(f"akaun.{name}: brand_id kosong")
        a.setdefault("networks", ["threads"])
        a.setdefault("slots", ["12:30", "20:30"])
    return tz, accts


def _read(p: Path, default):
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else default


def _write(p: Path, data) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def _caption(project: Path, meta: dict, link: str, networks: list[str]) -> str:
    txt = (project / "output" / meta["fail"]).with_suffix(".txt").read_text(encoding="utf-8").strip()
    if link and "threads" in networks:
        txt = f"{txt}\n\n{link}" if link not in txt else txt
    return txt


def _slots(acct: dict, tz: ZoneInfo, after: datetime):
    """Yield the account's daily slot times, strictly after `after`."""
    times = sorted(time.fromisoformat(s) for s in acct["slots"])
    d = after.date()
    while True:
        for t in times:
            dt = datetime.combine(d, t, tzinfo=tz)
            if dt > after:
                yield dt
        d += timedelta(days=1)


def build_queue(projects_dir: Path, start: date | None = None, lead_minutes: int = 30) -> list[dict]:
    tz_name, accts = load_accounts()
    tz = ZoneInfo(tz_name)
    ledger = _read(LEDGER, [])
    done = {e["id"] for e in ledger}

    # candidates grouped per account, then per product (round-robin so the
    # same product never posts twice in a row)
    per_acct: dict[str, dict[str, list[dict]]] = {}
    for cfg_path in sorted(Path(projects_dir).glob("*/config.toml")):
        cfg = load(cfg_path.parent)
        p = cfg.posting
        acct = p.get("akaun")
        if not acct:
            continue
        if acct not in accts:
            raise ValueError(f"{cfg.root.name}: akaun '{acct}' tiada dalam accounts.toml")
        for v in cfg.variasi:
            meta_path = cfg.output_dir / f"{cfg.root.name}_{v.id}.json"
            if not meta_path.exists():
                continue  # not rendered yet
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            pid = f"{cfg.root.name}_{v.id}"
            if pid in done:
                continue
            per_acct.setdefault(acct, {}).setdefault(cfg.root.name, []).append({
                "id": pid, "account": acct, "project": cfg.root.name, "variant": v.id,
                "video": str(cfg.output_dir / meta["fail"]),
                "text": _caption(cfg.root, meta, p.get("link", ""), accts[acct]["networks"]),
                "hook": meta.get("hook", ""),
                "ai_generated": meta.get("ai_generated", True),
            })

    now = datetime.now(tz) + timedelta(minutes=lead_minutes)
    if start:
        now = max(now, datetime.combine(start, time(0, 0), tzinfo=tz))
    queue = []
    for acct, products in per_acct.items():
        a = accts[acct]
        last = max((datetime.fromisoformat(e["date"]) for e in ledger if e["account"] == acct), default=now)
        slots = _slots(a, tz, max(last, now))
        order = []
        lists = [list(v) for _, v in sorted(products.items())]
        while any(lists):
            for lst in lists:
                if lst:
                    order.append(lst.pop(0))
        for item in order:
            item["date"] = next(slots).isoformat()
            item["brand_id"] = str(a["brand_id"])
            item["networks"] = a["networks"]
            item["timezone"] = tz_name
            if "threads" in a["networks"] and len(item["text"]) > THREADS_MAX:
                item["warning"] = f"caption {len(item['text'])} aksara > {THREADS_MAX} (had Threads)"
            queue.append(item)
    queue.sort(key=lambda e: e["date"])
    _write(QUEUE, queue)
    return queue


def payload(entry: dict, media_url: str, draft: bool = False) -> dict:
    """Metricool createScheduledPost `info` object for one queue entry."""
    dt = datetime.fromisoformat(entry["date"])
    nets = entry["networks"]
    info = {
        "autoPublish": True,
        "draft": draft,
        "descendants": [],
        "firstCommentText": "",
        "hasNotReadNotes": False,
        "media": [media_url] if media_url else [],
        "mediaAltText": [],
        "providers": [{"network": n} for n in nets],
        "publicationDate": {"dateTime": dt.strftime("%Y-%m-%dT%H:%M:%S"), "timezone": entry["timezone"]},
        "shortener": False,
        "text": entry["text"],
    }
    ai = bool(entry.get("ai_generated", True))
    if "threads" in nets:
        info["threadsData"] = {"allowedCountryCodes": [], "isAiGenerated": ai}
    if "tiktok" in nets:
        info["tiktokData"] = {"isAigc": ai, "commercialContentThirdParty": True,
                              "privacyOption": "PUBLIC_TO_EVERYONE", "title": entry.get("hook", "")[:90]}
    if "facebook" in nets:
        info["facebookData"] = {"type": "REEL"}
    if "instagram" in nets:
        info["instagramData"] = {"type": "REEL", "isAiGenerated": ai}
    return info


def get_entry(pid: str) -> dict:
    for e in _read(QUEUE, []):
        if e["id"] == pid:
            return e
    raise KeyError(f"'{pid}' tiada dalam {QUEUE.relative_to(REPO)} (jalankan: python -m autoedit queue)")


def mark(pid: str, metricool_id: str, media_url: str = "", draft: bool = False) -> dict:
    e = get_entry(pid)
    ledger = _read(LEDGER, [])
    if any(x["id"] == pid for x in ledger):
        raise ValueError(f"'{pid}' sudah ada dalam ledger")
    rec = {k: e[k] for k in ("id", "account", "brand_id", "project", "variant", "date", "networks")}
    rec.update(metricool_id=str(metricool_id), media_url=media_url, draft=draft,
               recorded_at=datetime.now().astimezone().isoformat(timespec="seconds"))
    ledger.append(rec)
    _write(LEDGER, ledger)
    _write(QUEUE, [x for x in _read(QUEUE, []) if x["id"] != pid])
    return rec
