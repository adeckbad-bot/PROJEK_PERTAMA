"""CLI:
  python -m autoedit new <nama-produk>          buat folder produk dari template
  python -m autoedit render <folder> [-v v1 v2]  render satu produk
  python -m autoedit render-all [--dir projects] render semua produk
"""
from __future__ import annotations

import argparse
import shutil
import sys
from pathlib import Path

from .pipeline import REPO, render_project

TEMPLATE = REPO / "templates" / "produk"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(prog="autoedit")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_new = sub.add_parser("new", help="buat folder produk baru")
    p_new.add_argument("nama")
    p_new.add_argument("--dir", default="projects")

    p_r = sub.add_parser("render", help="render satu folder produk")
    p_r.add_argument("folder")
    p_r.add_argument("-v", "--variasi", nargs="*", help="render variasi tertentu sahaja")

    p_all = sub.add_parser("render-all", help="render semua folder produk")
    p_all.add_argument("--dir", default="projects")

    a = ap.parse_args(argv)

    if a.cmd == "new":
        dst = Path(a.dir) / a.nama
        if dst.exists():
            print(f"Sudah wujud: {dst}")
            return 1
        shutil.copytree(TEMPLATE, dst)
        (dst / "clips").mkdir(exist_ok=True)
        print(f"Siap: {dst}\n  1) isi {dst}/config.toml\n  2) letak video/gambar dalam {dst}/clips/\n"
              f"  3) python -m autoedit render {dst}")
        return 0

    if a.cmd == "render":
        try:
            render_project(a.folder, only=a.variasi)
        except Exception as e:
            print(f"!! {e}")
            return 1
        return 0

    if a.cmd == "render-all":
        folders = sorted(p.parent for p in Path(a.dir).glob("*/config.toml"))
        if not folders:
            print(f"Tiada folder produk dalam {a.dir}/")
            return 1
        bad = []
        for f in folders:
            try:
                render_project(f)
            except Exception as e:
                print(f"!! {f.name}: {e}")
                bad.append(f.name)
        print(f"\nSelesai: {len(folders) - len(bad)}/{len(folders)} produk berjaya" + (f", gagal: {bad}" if bad else ""))
        return 1 if bad else 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
