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


def image_size(path: Path) -> tuple[int, int]:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout.strip().split("\n")[0]
    w, h = out.split(",")[:2]
    return int(w), int(h)


def list_clips(folder: Path) -> list[Path]:
    if not folder.exists():
        return []
    return sorted(p for p in folder.iterdir() if p.suffix.lower() in VIDEO_EXT | IMAGE_EXT)


def _cover(w: int, h: int) -> str:
    return f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1"


def render_segment(src: Path, start: float, length: float, out: Path, v: dict, zoom_in: bool) -> None:
    w, h, fps = v["lebar"], v["tinggi"], v["fps"]
    enc = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(fps)]
    if src.suffix.lower() in IMAGE_EXT and v.get("image_fit") == "blur":
        # whole image visible, centred, over a blurred copy of itself;
        # slow zoom on the foreground keeps it from looking static
        frames = max(int(round(length * fps)), 1)
        z = "1+0.08*on/{f}".format(f=frames) if zoom_in else "1.08-0.08*on/{f}".format(f=frames)
        iw, ih = image_size(src)
        lift = int(h * 0.0625)  # sit image higher so captions fit below it
        fg_w = w - 40
        fg_h = int(fg_w * ih / iw) // 2 * 2
        if fg_h > int(h * 0.62):  # tall image: limit height, keep aspect
            fg_h = int(h * 0.62) // 2 * 2
            fg_w = int(fg_h * iw / ih) // 2 * 2
        vf = (f"split[a][b];[a]{_cover(w, h)},boxblur=30:2,eq=brightness=-0.08[bg];"
              f"[b]scale={fg_w * 2}:{fg_h * 2},zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
              f":d={frames}:s={fg_w}x{fg_h}:fps={fps}[fg];"
              f"[bg]loop=loop={frames}:size=1,fps={fps}[bgl];[bgl][fg]overlay=(W-w)/2:max((H-h)/2-{lift}\\,60):shortest=1")
        run(["ffmpeg", "-y", "-loop", "1", "-i", str(src), "-t", f"{length:.3f}", "-filter_complex", vf, *enc, str(out)])
    elif src.suffix.lower() in IMAGE_EXT:
        # Ken Burns: slow zoom on stills so they don't look dead
        frames = max(int(round(length * fps)), 1)
        z = "min(zoom+0.0012,1.12)" if zoom_in else "if(eq(on,0),1.12,max(zoom-0.0012,1.0))"
        vf = (f"{_cover(w * 2, h * 2)},zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
              f":d={frames}:s={w}x{h}:fps={fps}")
        run(["ffmpeg", "-y", "-loop", "1", "-i", str(src), "-t", f"{length:.3f}", "-vf", vf, *enc, str(out)])
    else:
        # tpad: if the clip runs out before the slot ends, hold its last frame
        vf = f"{_cover(w, h)},fps={fps},tpad=stop_mode=clone:stop_duration={length + 1:.2f}"
        run(["ffmpeg", "-y", "-ss", f"{start:.3f}", "-i", str(src), "-t", f"{length:.3f}", "-vf", vf, *enc, str(out)])


def build_sequence(clips: list[Path], total: float, v: dict, work: Path, log=print) -> Path:
    """Cycle through clips in fixed-length cuts until `total` seconds are filled.

    Each clip remembers how far it has been used, so when it comes round again
    a fresh part of it is shown instead of the same opening seconds.
    """
    if not clips:
        raise RuntimeError("Tiada klip dalam folder clips/ (mp4/mov/jpg/png)")
    work.mkdir(parents=True, exist_ok=True)
    names = {c.name for c in clips}
    if v.get("timeline_flow"):
        # an entry may list fallbacks: "flow_02.mp4|before_wide.jpg" -> first file that exists
        resolved, missing, waiting = [], [], []
        for n, t in v["timeline_flow"]:
            opts = str(n).split("|")
            pick = next((o for o in opts if o in names), None)
            if pick is None:
                missing.append(opts[0])
            elif pick != opts[0]:
                waiting.append(opts[0])
            resolved.append([pick or opts[0], t])
        if not missing:
            log("  guna timeline_flow" + (f" (belum ada, guna gambar: {', '.join(waiting)})" if waiting else ""))
            return _timeline_sequence(clips, total, dict(v, timeline=resolved), work, log)
        log(f"  timeline_flow belum lengkap (tiada: {', '.join(missing)}), guna timeline gambar")
    if v.get("timeline"):
        return _timeline_sequence(clips, total, v, work, log)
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


def _timeline_sequence(clips: list[Path], total: float, v: dict, work: Path, log=print) -> Path:
    """[video] timeline = [["file", start_sec], ...]: each clip runs until the next start."""
    by_name = {c.name: c for c in clips}
    tl = [(str(n), float(t)) for n, t in v["timeline"]]
    missing = [n for n, _ in tl if n not in by_name]
    if missing:
        raise RuntimeError(f"timeline: fail tiada dalam clips/: {missing}")
    if tl[0][1] != 0:
        raise RuntimeError("timeline: klip pertama mesti mula pada 0")
    segs, offsets = [], {}
    for i, (name, start) in enumerate(tl):
        end = tl[i + 1][1] if i + 1 < len(tl) else total
        if end <= start:
            raise RuntimeError(f"timeline: masa tidak menaik pada '{name}' ({start})")
        end = min(end, total)
        if end <= start:
            break
        src = by_name[name]
        off = offsets.get(name, 0.0)
        out = work / f"seg_{len(segs):03d}.mp4"
        render_segment(src, off, end - start, out, v, zoom_in=(i % 2 == 0))
        offsets[name] = off + (end - start) if src.suffix.lower() in VIDEO_EXT else 0.0
        segs.append(out)
    log(f"  {len(segs)} potongan ikut timeline")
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
