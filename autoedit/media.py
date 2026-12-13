"""ffmpeg helpers: probing, normalising clips, building the cut sequence, final mix."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

VIDEO_EXT = {".mp4", ".mov", ".m4v", ".webm", ".mkv"}
IMAGE_EXT = {".jpg", ".jpeg", ".png", ".webp"}


def run(cmd: list[str]) -> None:
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise RuntimeError("ffmpeg gagal:\n" + " ".join(cmd) + "\n" + p.stderr[-2000:])


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout
    return float(json.loads(out)["format"]["duration"])


def list_clips(folder: Path) -> list[Path]:
    if not folder.exists():
        return []
    return sorted(p for p in folder.iterdir() if p.suffix.lower() in VIDEO_EXT | IMAGE_EXT)


def _cover(w: int, h: int) -> str:
    return f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1"


def render_segment(src: Path, start: float, length: float, out: Path, v: dict, zoom_in: bool) -> None:
    w, h, fps = v["lebar"], v["tinggi"], v["fps"]
    enc = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(fps)]
    if src.suffix.lower() in IMAGE_EXT:
        # Ken Burns: slow zoom on stills so they don't look dead
        frames = max(int(round(length * fps)), 1)
        z = "min(zoom+0.0012,1.12)" if zoom_in else "if(eq(on,0),1.12,max(zoom-0.0012,1.0))"
        vf = (f"{_cover(w * 2, h * 2)},zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
              f":d={frames}:s={w}x{h}:fps={fps}")
        run(["ffmpeg", "-y", "-loop", "1", "-i", str(src), "-t", f"{length:.3f}", "-vf", vf, *enc, str(out)])
    else:
        vf = f"{_cover(w, h)},fps={fps}"
        run(["ffmpeg", "-y", "-ss", f"{start:.3f}", "-i", str(src), "-t", f"{length:.3f}", "-vf", vf, *enc, str(out)])


def build_sequence(clips: list[Path], total: float, v: dict, work: Path, log=print) -> Path:
    """Cycle through clips in fixed-length cuts until `total` seconds are filled.

    Each clip remembers how far it has been used, so when it comes round again
    a fresh part of it is shown instead of the same opening seconds.
    """
    if not clips:
        raise RuntimeError("Tiada klip dalam folder clips/ (mp4/mov/jpg/png)")
    work.mkdir(parents=True, exist_ok=True)
    lengths = {c: (duration(c) if c.suffix.lower() in VIDEO_EXT else 1e9) for c in clips}
    offsets = {c: 0.0 for c in clips}
    cut = float(v["cut_every"])
    segs, t, i = [], 0.0, 0
    while t < total - 0.01:
        c = clips[i % len(clips)]
        want = min(cut, total - t)
        avail = lengths[c] - offsets[c]
        if avail < min(want, 0.8):  # clip used up: start it over
            offsets[c], avail = 0.0, lengths[c]
        seg_len = min(want, avail)
        out = work / f"seg_{len(segs):03d}.mp4"
        render_segment(c, offsets[c], seg_len, out, v, zoom_in=(i % 2 == 0))
        segs.append(out)
        offsets[c] += seg_len
        t += seg_len
        i += 1
    log(f"  {len(segs)} potongan dari {len(clips)} klip")
    lst = work / "concat.txt"
    lst.write_text("".join(f"file '{s.name}'\n" for s in segs))
    base = work / "base.mp4"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(base)])
    return base


def final_render(base: Path, voice: Path, subs: Path, music: Path | None, total: float,
                 out: Path, v: dict, fonts_dir: Path) -> None:
    sub_filter = f"ass={_esc(subs)}"
    if fonts_dir.exists() and any(fonts_dir.iterdir()):
        sub_filter += f":fontsdir={_esc(fonts_dir)}"
    cmd = ["ffmpeg", "-y", "-i", str(base), "-i", str(voice)]
    voice_chain = "[1:a]aresample=44100,apad,loudnorm=I=-14:TP=-1.5:LRA=11[vo]"
    if music:
        cmd += ["-stream_loop", "-1", "-i", str(music)]
        vol = float(v["music_volume"])
        afilter = (
            f"{voice_chain};[vo]asplit=2[vo1][vo2];"
            f"[2:a]aresample=44100,volume={vol}[mu];"
            # music ducks under the voice, comes back up when voice stops
            f"[mu][vo2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck];"
            f"[vo1][duck]amix=inputs=2:duration=first:normalize=0,"
            f"afade=t=out:st={max(total - 0.4, 0):.2f}:d=0.4[a]"
        )
    else:
        afilter = voice_chain.replace("[vo]", "[a]")
    cmd += [
        "-filter_complex", f"[0:v]{sub_filter}[v];{afilter}",
        "-map", "[v]", "-map", "[a]", "-t", f"{total:.3f}",
        "-c:v", "libx264", "-preset", "medium", "-crf", str(v["crf"]), "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-movflags", "+faststart", str(out),
    ]
    run(cmd)


def _esc(p: Path) -> str:
    # escape for ffmpeg filter args
    return str(p).replace("\\", "/").replace(":", "\\:").replace("'", "\\'").replace(",", "\\,")
