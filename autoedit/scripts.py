"""Script factory: brief -> (Claude writes JSON) -> validate -> skrip.toml.

  python -m autoedit brief <folder> [-n 8]           writing brief for Claude
  python -m autoedit add-scripts <folder> <file|->   validate + save to skrip.toml
  python -m autoedit check <folder>                  validate the scripts already there

skrip.toml holds generated [[variasi]] next to config.toml, so config.toml
stays hand-edited and the factory can rewrite its own file freely.
"""
from __future__ import annotations

import json
import re
import tomllib
from pathlib import Path

WORDS_PER_SEC = 2.6          # Malay voiceover at speed ~1.05
MIN_WORDS, MAX_WORDS = 45, 120
HOOK_MAX_WORDS, HOOK_MAX_CHARS = 12, 60

ANGLES = {
    "masalah": "start from a pain the viewer feels right now",
    "amaran": "warning / mistake people make ('jangan beli X sebelum...')",
    "rahsia": "a little-known tip or hack",
    "pov": "POV / relatable situation",
    "perbandingan": "before vs after, or this vs the usual way (no competitor brand names)",
    "harga": "value for money, without fake discounts",
    "demo": "show it working, step by step",
    "reaksi": "honest first reaction / surprise",
    "senarai": "'3 sebab...' list format",
    "soalan": "open with a question the viewer answers in their head",
}

# Claims that get affiliate videos taken down or accounts restricted.
# Matched case-insensitively against hook + script.
BANNED = [
    (r"\bsembuh\w*|\bmenyembuh\w*|\bubat\w*|\brawat\w*|\bpenawar\b", "medical cure claim"),
    (r"\bkurus\b.*\b\d+\s*(hari|minggu)|\bturun\s+\d+\s*kg", "weight-loss result claim"),
    (r"\b100\s*%|\bdijamin\b|\bjaminan\b|\bpasti\s+berkesan|\bconfirm\s+berkesan", "guaranteed result"),
    (r"\bhilang\s+terus\b|\bkekal\s+selamanya\b", "permanent result claim"),
    (r"\bkaya\s+cepat|\bpendapatan\s+pasif\s+dijamin|\bpasti\s+untung", "income claim"),
    (r"\bkkm\b|\bkementerian\b|\blulus(an)?\s+kkm\b", "regulator approval claim (only if you can prove it)"),
    (r"\bstok\s+(terakhir|last)\b|\btinggal\s+\d+\s+unit", "fake scarcity"),
    (r"\bdoktor\s+(sahkan|cadang)|\bpakar\s+(sahkan|cadang)", "fake expert endorsement"),
]
CTA_HINTS = ("beg kuning", "troli", "link", "klik", "tekan", "checkout", "bio", "komen")
EMOJI = re.compile("[\U0001F000-\U0001FAFF☀-➿️]")


def _spoken(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", " ", text)).strip()


def _load_toml(p: Path) -> dict:
    return tomllib.loads(p.read_text(encoding="utf-8")) if p.exists() else {}


def existing_variants(folder: Path) -> list[dict]:
    out = []
    for name in ("config.toml", "skrip.toml"):
        out += _load_toml(folder / name).get("variasi", [])
    return out


# ---------------------------------------------------------------- brief

def brief(folder: Path, n: int = 8) -> str:
    cfg = _load_toml(folder / "config.toml")
    p = cfg.get("produk", {})
    if not p.get("nama") or p["nama"] == "Nama Produk":
        raise ValueError("Isi [produk] nama dan fakta produk dalam config.toml dulu")
    have = [v.get("hook", "") for v in existing_variants(folder) if v.get("hook")]

    def lst(key):
        v = p.get(key) or []
        return "\n".join(f"  - {x}" for x in v) if isinstance(v, list) else f"  - {v}"

    angles = "\n".join(f"  - {k}: {d}" for k, d in ANGLES.items())
    banned = "\n".join(f"  - {why}" for _, why in BANNED)
    used = "\n".join(f"  - {h}" for h in have) or "  (none yet)"
    return f"""# Script brief: {p['nama']}

Write {n} short-video scripts (TikTok / Threads / Reels) selling this product as an affiliate.
Language: casual Malaysian Malay (bahasa santai, boleh rojak sikit), spoken by a voiceover.

## Product facts (use ONLY these, invent nothing)
- Name: {p['nama']}
- Price: {p.get('harga') or '(not given: do not mention a price)'}
- Target viewer: {p.get('sasaran') or '(general)'}
- Pain points:
{lst('masalah')}
- Benefits / features:
{lst('kelebihan')}
- Proof (sold count, rating, reviews):
{lst('bukti')}
- CTA line: {p.get('cta')}

## Formula for every script
Hook (first sentence, <= 2 seconds) -> problem -> product as the answer -> proof/demo -> CTA.
- Each script uses a DIFFERENT angle, chosen from:
{angles}
- `hook`: the on-screen text, max {HOOK_MAX_WORDS} words / {HOOK_MAX_CHARS} characters. The spoken script starts with the same idea.
- `skrip`: {MIN_WORDS}-{MAX_WORDS} spoken words (about 20-45 seconds). Short sentences. End with the CTA.
- `[notes in brackets]` are allowed for yourself; they are not spoken.
- No emoji, no hashtags, no competitor brand names.
- Write numbers as words when spoken naturally (e.g. "dua puluh sembilan ringgit").

## Never write (account-health rules; these fail validation)
{banned}
- Anything not supported by the product facts above.

## Hooks already used (do not repeat or paraphrase)
{used}

## Output
Only a JSON array, no prose:
[{{"sudut": "<angle>", "hook": "...", "skrip": "..."}}, ...]
"""


# ---------------------------------------------------------------- validate

def validate(items: list[dict], harga: str = "", taken_hooks: set[str] | None = None) -> tuple[list[str], list[str]]:
    errors, warns = [], []
    seen = set(h.strip().lower() for h in (taken_hooks or set()))
    price_digits = re.sub(r"[^\d.]", "", harga or "")
    for i, it in enumerate(items, 1):
        tag = f"#{i}" + (f" ({it.get('sudut')})" if it.get("sudut") else "")
        hook, skrip = (it.get("hook") or "").strip(), (it.get("skrip") or "").strip()
        if not hook or not skrip:
            errors.append(f"{tag}: hook and skrip are both required")
            continue
        if it.get("sudut") and it["sudut"] not in ANGLES:
            warns.append(f"{tag}: unknown angle '{it['sudut']}'")
        hw = len(hook.split())
        if hw > HOOK_MAX_WORDS or len(hook) > HOOK_MAX_CHARS:
            errors.append(f"{tag}: hook too long ({hw} words, {len(hook)} chars)")
        if hook.lower() in seen:
            errors.append(f"{tag}: duplicate hook '{hook}'")
        seen.add(hook.lower())
        spoken = _spoken(skrip)
        wc = len(spoken.split())
        if not MIN_WORDS <= wc <= MAX_WORDS:
            errors.append(f"{tag}: {wc} spoken words (~{wc / WORDS_PER_SEC:.0f}s); need {MIN_WORDS}-{MAX_WORDS}")
        text = f"{hook} {spoken}"
        if EMOJI.search(text):
            errors.append(f"{tag}: contains emoji")
        if "#" in text:
            errors.append(f"{tag}: contains hashtag")
        for pat, why in BANNED:
            m = re.search(pat, text, re.I)
            if m:
                errors.append(f"{tag}: {why}: '{m.group(0)}'")
        tail = spoken.lower()[-120:]
        if not any(c in tail for c in CTA_HINTS):
            warns.append(f"{tag}: no clear CTA at the end")
        for amt in re.findall(r"rm\s?(\d+(?:\.\d+)?)", text, re.I):
            if price_digits and amt != price_digits:
                warns.append(f"{tag}: mentions RM{amt} but price is {harga}")
            elif not price_digits:
                warns.append(f"{tag}: mentions RM{amt} but no price in [produk]")
    return errors, warns


# ---------------------------------------------------------------- write

def _toml_str(s: str) -> str:
    s = s.strip().replace("\\", "\\\\").replace('"""', '\\"\\"\\"')
    return '"""\n' + s + '\n"""'


def _toml_line(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)  # JSON strings are valid TOML basic strings


def add_scripts(folder: Path, items: list[dict], replace: bool = False, force: bool = False) -> tuple[list[str], list[str], list[str]]:
    folder = Path(folder)
    cfg = _load_toml(folder / "config.toml")
    harga = cfg.get("produk", {}).get("harga", "")
    skrip_path = folder / "skrip.toml"
    kept = [] if replace else _load_toml(skrip_path).get("variasi", [])
    manual = cfg.get("variasi", [])
    taken = {v.get("hook", "") for v in kept + manual}
    errors, warns = validate(items, harga, taken)
    if errors and not force:
        return errors, warns, []

    used_ids = {str(v.get("id")) for v in kept + manual}
    n, new = 1, []
    for it in items:
        while f"v{n}" in used_ids:
            n += 1
        vid = f"v{n}"
        used_ids.add(vid)
        new.append({"id": vid, "sudut": it.get("sudut", ""), "hook": it["hook"].strip(), "skrip": it["skrip"]})

    blocks = ["# Generated by the script factory (python -m autoedit add-scripts).",
              "# Safe to edit by hand; run `python -m autoedit check` after editing.", ""]
    for v in kept + new:
        blocks += ["[[variasi]]", f"id    = {_toml_line(str(v['id']))}"]
        if v.get("sudut"):
            blocks.append(f"sudut = {_toml_line(v['sudut'])}")
        blocks += [f"hook  = {_toml_line(v['hook'])}", f"skrip = {_toml_str(v['skrip'])}", ""]
    text = "\n".join(blocks)
    tomllib.loads(text)  # never write a file we can't read back
    skrip_path.write_text(text, encoding="utf-8")
    return errors, warns, [v["id"] for v in new]


def check(folder: Path) -> tuple[list[str], list[str]]:
    folder = Path(folder)
    harga = _load_toml(folder / "config.toml").get("produk", {}).get("harga", "")
    return validate(existing_variants(folder), harga)
