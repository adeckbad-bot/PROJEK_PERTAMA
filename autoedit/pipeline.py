"""Render every variant of one product folder into finished 9:16 videos."""
from __future__ import annotations

import json
import shutil
import time
from pathlib import Path

from . import captions, media, tts
from .config import ProjectConfig, Variant, load

REPO = Path(__file__).resolve().parent.parent
FONTS = REPO / "assets" / "fonts"


def write_caption(cfg: ProjectConfig, v: Variant, out: Path) -> None:
    c = cfg.caption
    teks = c["teks"] or (v.hook or cfg.produk["nama"])
    tags = " ".join(c["hashtags"])
    body = "\n\n".join(x for x in (teks, tags, c["disclosure"]) if x)
    out.write_text(body + "\n", encoding="utf-8")


def render_variant(cfg: ProjectConfig, v: Variant, log=print) -> Path:
    t0 = time.time()
    work = cfg.build_dir / v.id
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True)
    cfg.output_dir.mkdir(parents=True, exist_ok=True)

    voice, words = tts.ensure_voice(cfg, v, log=log)
    total = media.duration(voice) + float(cfg.video["tail"])
    if words:
        total = max(total, words[-1]["end"] + float(cfg.video["tail"]))
    log(f"  [{v.id}] tempoh {total:.1f}s, {len(words)} perkataan")

    clips = media.list_clips(cfg.clips_dir)
    base = media.build_sequence(clips, total, cfg.video, work, log=log)
    subs = captions.build_ass(words, total, v.hook, cfg.video, cfg.produk, work / "subs.ass")
    music = cfg.resolve(cfg.video["music"]) if cfg.video["music"] else None

    slug = cfg.root.name
    out = cfg.output_dir / f"{slug}_{v.id}.mp4"
    media.final_render(base, voice, subs, music, total, out, cfg.video, FONTS)
    write_caption(cfg, v, out.with_suffix(".txt"))
    (out.with_suffix(".json")).write_text(json.dumps({
        "produk": cfg.produk["nama"], "variasi": v.id, "hook": v.hook,
        "tempoh_saat": round(total, 2), "fail": out.name,
        "ai_generated": bool(cfg.video.get("label_ai")),
    }, ensure_ascii=False, indent=2))
    shutil.rmtree(work)  # keep build/ small; voice cache stays
    log(f"  [{v.id}] siap -> {out.relative_to(cfg.root.parent)} ({time.time() - t0:.0f}s)")
    return out


def render_project(project_dir: str | Path, only: list[str] | None = None, log=print) -> list[Path]:
    cfg = load(project_dir)
    log(f"== {cfg.root.name} ({cfg.produk['nama']}) ==")
    outs, failed = [], []
    for v in cfg.variasi:
        if only and v.id not in only:
            continue
        try:
            outs.append(render_variant(cfg, v, log=log))
        except Exception as e:  # one bad variant shouldn't stop the batch
            log(f"  [{v.id}] GAGAL: {e}")
            failed.append(v.id)
    if failed:
        raise RuntimeError(f"{cfg.root.name}: variasi gagal {failed}")
    return outs
