"""Build an .ass subtitle file: word-highlight captions, hook, price, CTA, AI label.

Layout is for 1080x1920 and keeps text out of TikTok/Reels UI zones
(top ~200px, bottom ~420px, right ~150px).
"""
from __future__ import annotations

from pathlib import Path

WHITE = "&H00FFFFFF"
YELLOW = "&H0000E5FF"   # ASS colours are &HAABBGGRR
BLACK = "&H00000000"
RED = "&H002A2AE6"
SHADOW = "&H80000000"


def _t(sec: float) -> str:
    sec = max(sec, 0.0)
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def _esc(text: str) -> str:
    return text.replace("\\", "").replace("{", "(").replace("}", ")").replace("\n", "\\N")


def _wrap(text: str, max_chars: int) -> str:
    lines, cur = [], ""
    for w in text.split():
        if cur and len(cur) + 1 + len(w) > max_chars:
            lines.append(cur)
            cur = w
        else:
            cur = f"{cur} {w}".strip()
    if cur:
        lines.append(cur)
    return "\\N".join(lines)


def build_ass(words: list[dict], total: float, hook: str, cfg_video: dict, produk: dict, out: Path) -> Path:
    v = cfg_video
    W, H = v["lebar"], v["tinggi"]
    font, fs = v["font"], int(v["font_size"])
    upper = bool(v["uppercase"])

    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,{font},{fs},{WHITE},{WHITE},{BLACK},{SHADOW},-1,0,0,0,100,100,0,0,1,7,3,2,90,150,{int(H * (0.22 if v.get("image_fit") == "blur" else 0.30))},1
Style: SubHigh,{font},{fs},{WHITE},{WHITE},{BLACK},{SHADOW},-1,0,0,0,100,100,0,0,1,7,3,2,90,150,{int(H * 0.42)},1
Style: Hook,{font},{int(fs * 0.9)},{BLACK},{BLACK},{WHITE},{WHITE},-1,0,0,0,100,100,0,0,3,18,0,8,90,150,{int(H * 0.14)},1
Style: Price,{font},{int(fs * 0.85)},{WHITE},{WHITE},{RED},{RED},-1,0,0,0,100,100,0,0,3,16,0,8,90,150,{int(H * 0.14)},1
Style: CTA,{font},{int(fs * 0.95)},{BLACK},{BLACK},{YELLOW},{YELLOW},-1,0,0,0,100,100,0,0,3,22,0,5,90,150,0,1
Style: Label,{font},30,&H40FFFFFF,&H40FFFFFF,&H80000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,7,40,40,{int(H * 0.11)},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev: list[str] = []

    def add(layer, start, end, style, text):
        if end > start:
            ev.append(f"Dialogue: {layer},{_t(start)},{_t(end)},{style},,0,0,0,,{text}")

    hook_end = min(float(v["hook_duration"]), total)
    cta_start = max(total - float(v["cta_duration"]), hook_end)

    # --- captions: groups of N words, active word highlighted yellow + pop
    n = max(int(v["words_per_caption"]), 1)
    ws = [dict(w, w=(w["w"].upper() if upper else w["w"])) for w in words]
    # group up to n words, but never across a sentence end
    groups, cur = [], []
    for w in ws:
        cur.append(w)
        if len(cur) == n or w["w"].rstrip("\"')").endswith((".", "?", "!")):
            groups.append(cur)
            cur = []
    if cur:
        groups.append(cur)
    flat_starts = [g[0]["start"] for g in groups[1:]] + [None]
    for chunk, nxt in zip(groups, flat_starts):
        chunk_end = nxt if nxt is not None else chunk[-1]["end"] + 0.25
        for i, w in enumerate(chunk):
            start = w["start"]
            end = chunk[i + 1]["start"] if i + 1 < len(chunk) else chunk_end
            parts = []
            for j, other in enumerate(chunk):
                t = _esc(other["w"])
                if j == i:
                    t = "{\\c" + YELLOW + "&\\fscx108\\fscy108}" + t + "{\\c" + WHITE + "&\\fscx100\\fscy100}"
                parts.append(t)
            raised = any(a <= start < b for a, b in (v.get("caption_raise") or []))
            add(1, start, min(end, cta_start), "SubHigh" if raised else "Sub", " ".join(parts))

    # --- hook (top, first seconds)
    if hook:
        txt = _wrap(_esc(hook.upper() if upper else hook), 22)
        add(3, 0, hook_end, "Hook", "{\\fad(80,150)\\t(0,180,\\fscx106\\fscy106)\\t(180,300,\\fscx100\\fscy100)}" + txt)

    # --- price badge (top, after hook until CTA)
    if produk.get("harga"):
        add(3, hook_end + 0.1, cta_start, "Price", "{\\fad(150,150)}" + _esc(str(produk["harga"])))

    # --- CTA (centre, last seconds), gentle pulse
    if produk.get("cta"):
        txt = _wrap(_esc(produk["cta"].upper() if upper else produk["cta"]), 18)
        pulse = "\\t(0,400,\\fscx108\\fscy108)\\t(400,800,\\fscx100\\fscy100)\\t(800,1200,\\fscx108\\fscy108)\\t(1200,1600,\\fscx100\\fscy100)"
        add(4, cta_start, total, "CTA", "{\\fad(120,0)" + pulse + "}" + txt)

    # --- AI disclosure label (whole video)
    if v.get("label_ai"):
        add(5, 0, total, "Label", _esc(v["label_ai"]))

    out.write_text(header + "\n".join(ev) + "\n", encoding="utf-8")
    return out
