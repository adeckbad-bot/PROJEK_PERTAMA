"""Voiceover: ElevenLabs (with word timestamps) or a voice file you supply.

Outputs per variant, in build/:
  voice_<id>.mp3   the audio
  words_<id>.json  {"hash": ..., "words": [{"w": str, "start": s, "end": s}, ...]}

The script hash is stored so a voice is only generated again (and credits spent)
when the script or voice settings change.
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import re
import shutil
import urllib.error
import urllib.request
from pathlib import Path

from .config import ProjectConfig, Variant
from .media import duration

API = "https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps"


def _hash(cfg: ProjectConfig, v: Variant) -> str:
    key = json.dumps({"skrip": v.skrip, "suara": cfg.suara}, sort_keys=True)
    return hashlib.sha256(key.encode()).hexdigest()[:16]


def _words_from_alignment(al: dict) -> list[dict]:
    chars = al["characters"]
    starts = al["character_start_times_seconds"]
    ends = al["character_end_times_seconds"]
    words, cur, cs, ce = [], "", None, None
    for ch, s, e in zip(chars, starts, ends):
        if ch.isspace():
            if cur:
                words.append({"w": cur, "start": cs, "end": ce})
            cur, cs = "", None
            continue
        if cs is None:
            cs = s
        cur += ch
        ce = e
    if cur:
        words.append({"w": cur, "start": cs, "end": ce})
    return words


def _even_words(text: str, total: float, lead: float = 0.1) -> list[dict]:
    """Fallback timing: spread words over the audio by character length."""
    tokens = text.split()
    if not tokens:
        return []
    span = max(total - lead * 2, 0.5)
    weights = [len(t) + 2 for t in tokens]
    unit = span / sum(weights)
    t, out = lead, []
    for tok, wgt in zip(tokens, weights):
        d = wgt * unit
        out.append({"w": tok, "start": round(t, 3), "end": round(t + d, 3)})
        t += d
    return out


def _whisper_words(audio: Path) -> list[dict] | None:
    try:
        from faster_whisper import WhisperModel  # optional dependency
    except ImportError:
        return None
    model = WhisperModel(os.environ.get("WHISPER_MODEL", "small"), compute_type="int8")
    segs, _ = model.transcribe(str(audio), word_timestamps=True, language="ms")
    return [{"w": w.word.strip(), "start": w.start, "end": w.end} for s in segs for w in s.words if w.word.strip()]


def _elevenlabs(cfg: ProjectConfig, v: Variant, out_audio: Path) -> list[dict]:
    key = os.environ.get("ELEVENLABS_API_KEY")
    voice_id = cfg.suara["voice_id"]
    if not key or not voice_id:
        raise RuntimeError(
            "Tiada suara untuk variasi '%s'. Letak fail voice_%s.mp3 dalam folder produk, "
            "atau set ELEVENLABS_API_KEY dan [suara].voice_id." % (v.id, v.id)
        )
    body = {
        "text": v.skrip,
        "model_id": cfg.suara["model_id"],
        "voice_settings": {
            "stability": cfg.suara["stability"],
            "similarity_boost": cfg.suara["similarity_boost"],
            "style": cfg.suara["style"],
            "speed": cfg.suara["speed"],
        },
    }
    req = urllib.request.Request(
        API.format(voice_id=voice_id),
        data=json.dumps(body).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            data = json.loads(r.read())
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"ElevenLabs gagal ({e.code}): {e.read().decode(errors='ignore')[:400]}") from e
    out_audio.write_bytes(base64.b64decode(data["audio_base64"]))
    al = data.get("normalized_alignment") or data.get("alignment")
    return _words_from_alignment(al) if al else _even_words(v.skrip, duration(out_audio))


def _clean_script(text: str) -> str:
    # remove [arahan pentas] and collapse whitespace; what's left is what is spoken
    return re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", " ", text)).strip()


def ensure_voice(cfg: ProjectConfig, v: Variant, log=print) -> tuple[Path, list[dict]]:
    cfg.build_dir.mkdir(parents=True, exist_ok=True)
    v = Variant(id=v.id, hook=v.hook, skrip=_clean_script(v.skrip))
    audio = cfg.build_dir / f"voice_{v.id}.mp3"
    meta = cfg.build_dir / f"words_{v.id}.json"
    h = _hash(cfg, v)

    # 1) user-supplied voice file in product folder wins
    supplied = next((p for p in (cfg.root / f"voice_{v.id}.mp3", cfg.root / f"voice_{v.id}.wav") if p.exists()), None)
    if supplied:
        sh = h + ":" + str(supplied.stat().st_mtime_ns)
        if meta.exists() and json.loads(meta.read_text()).get("hash") == sh and audio.exists():
            return audio, json.loads(meta.read_text())["words"]
        log(f"  [{v.id}] guna suara sendiri: {supplied.name}")
        shutil.copyfile(supplied, audio) if supplied.suffix == ".mp3" else _to_mp3(supplied, audio)
        words = _whisper_words(audio) or _even_words(v.skrip, duration(audio))
        meta.write_text(json.dumps({"hash": sh, "words": words}, ensure_ascii=False, indent=1))
        return audio, words

    # 2) cached ElevenLabs result
    if meta.exists() and audio.exists() and json.loads(meta.read_text()).get("hash") == h:
        log(f"  [{v.id}] suara dari cache (tiada kredit digunakan)")
        return audio, json.loads(meta.read_text())["words"]

    # 3) generate
    log(f"  [{v.id}] jana suara ElevenLabs...")
    words = _elevenlabs(cfg, v, audio)
    meta.write_text(json.dumps({"hash": h, "words": words}, ensure_ascii=False, indent=1))
    return audio, words


def _to_mp3(src: Path, dst: Path) -> None:
    from .media import run

    run(["ffmpeg", "-y", "-i", str(src), "-c:a", "libmp3lame", "-b:a", "192k", str(dst)])
