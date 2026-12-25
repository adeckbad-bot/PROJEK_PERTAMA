"""Load a product folder's config.toml and fill in defaults."""
from __future__ import annotations

import tomllib
from dataclasses import dataclass, field
from pathlib import Path

DEFAULTS = {
    "produk": {"nama": "", "harga": "", "cta": "Tekan beg kuning sekarang",
               "sasaran": "", "masalah": [], "kelebihan": [], "bukti": []},
    "suara": {
        "voice_id": "",
        "model_id": "eleven_multilingual_v2",
        "stability": 0.45,
        "similarity_boost": 0.8,
        "style": 0.3,
        "speed": 1.05,
    },
    "video": {
        "lebar": 1080,
        "tinggi": 1920,
        "fps": 30,
        "cut_every": 2.2,       # saat setiap potongan klip (cut laju = retention tinggi)
        "hook_duration": 2.5,   # berapa lama teks hook di atas
        "cta_duration": 2.5,    # berapa lama CTA di hujung
        "tail": 0.6,            # senyap selepas suara habis
        "music": "",            # path ke mp3 (relatif ke folder produk atau root repo)
        "music_volume": 0.18,
        "font": "DejaVu Sans",
        "font_size": 84,
        "words_per_caption": 3,
        "uppercase": True,
        "label_ai": "Kandungan dijana AI",  # kosongkan untuk buang label
        "crf": 20,
        "image_fit": "cover",   # "blur" = gambar penuh atas latar kabur (bagus untuk gambar produk segi empat)
    },
    "caption": {"teks": "", "hashtags": [], "disclosure": "#affiliate #komisyen"},
    "posting": {"akaun": "", "link": ""},
}


@dataclass
class Variant:
    id: str
    hook: str
    skrip: str


@dataclass
class ProjectConfig:
    root: Path
    produk: dict
    suara: dict
    video: dict
    caption: dict
    posting: dict
    variasi: list[Variant] = field(default_factory=list)

    @property
    def clips_dir(self) -> Path:
        return self.root / "clips"

    @property
    def build_dir(self) -> Path:
        return self.root / "build"

    @property
    def output_dir(self) -> Path:
        return self.root / "output"

    def resolve(self, p: str) -> Path | None:
        """Resolve a path relative to the product folder, then the repo root."""
        if not p:
            return None
        for base in (self.root, self.root.parent.parent, Path.cwd()):
            cand = (base / p).resolve()
            if cand.exists():
                return cand
        raise FileNotFoundError(f"Fail tidak dijumpai: {p}")


def _merge(defaults: dict, given: dict) -> dict:
    out = dict(defaults)
    out.update(given or {})
    return out


def load(project_dir: str | Path) -> ProjectConfig:
    root = Path(project_dir).resolve()
    cfg_path = root / "config.toml"
    if not cfg_path.exists():
        raise FileNotFoundError(f"Tiada config.toml dalam {root}")
    data = tomllib.loads(cfg_path.read_text(encoding="utf-8"))

    raw = list(data.get("variasi", []))
    skrip_path = root / "skrip.toml"   # written by the script factory
    if skrip_path.exists():
        raw += tomllib.loads(skrip_path.read_text(encoding="utf-8")).get("variasi", [])

    variants = []
    for i, v in enumerate(raw, start=1):
        skrip = (v.get("skrip") or "").strip()
        if not skrip:
            raise ValueError(f"Variasi #{i} tiada 'skrip'")
        variants.append(Variant(id=str(v.get("id") or f"v{i}"), hook=v.get("hook", ""), skrip=skrip))
    if not variants:
        raise ValueError("Tiada skrip. Jana dulu: python -m autoedit brief <folder> (lihat SCRIPTS.md)")
    ids = [v.id for v in variants]
    if len(set(ids)) != len(ids):
        raise ValueError(f"ID variasi berulang: {ids}")

    return ProjectConfig(
        root=root,
        produk=_merge(DEFAULTS["produk"], data.get("produk")),
        suara=_merge(DEFAULTS["suara"], data.get("suara")),
        video=_merge(DEFAULTS["video"], data.get("video")),
        caption=_merge(DEFAULTS["caption"], data.get("caption")),
        posting=_merge(DEFAULTS["posting"], data.get("posting")),
        variasi=variants,
    )
