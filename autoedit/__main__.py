"""CLI:
  python -m autoedit new <nama-produk>          buat folder produk dari template
  python -m autoedit render <folder> [-v v1 v2]  render satu produk
  python -m autoedit render-all [--dir projects] render semua produk
  python -m autoedit queue [--start YYYY-MM-DD]  susun jadual posting -> posting/queue.json
  python -m autoedit payload <id> --media-url U  JSON 'info' untuk Metricool
  python -m autoedit mark <id> --metricool-id N  rekod post dalam posting/ledger.json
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

    p_q = sub.add_parser("queue", help="susun jadual posting")
    p_q.add_argument("--dir", default="projects")
    p_q.add_argument("--start", help="tarikh mula (YYYY-MM-DD)")

    p_p = sub.add_parser("payload", help="cetak JSON info Metricool")
    p_p.add_argument("id")
    p_p.add_argument("--media-url", default="")
    p_p.add_argument("--draft", action="store_true")

    p_m = sub.add_parser("mark", help="rekod post yang sudah dijadualkan")
    p_m.add_argument("id")
    p_m.add_argument("--metricool-id", required=True)
    p_m.add_argument("--media-url", default="")
    p_m.add_argument("--draft", action="store_true")

    a = ap.parse_args(argv)

    if a.cmd in ("queue", "payload", "mark"):
        import json
        from datetime import date
        from . import post
        try:
            if a.cmd == "queue":
                q = post.build_queue(Path(a.dir), date.fromisoformat(a.start) if a.start else None)
                for e in q:
                    print(f"{e['date'][:16]}  {e['account']:<16} {e['id']}" + (f"  !! {e['warning']}" if e.get("warning") else ""))
                print(f"{len(q)} post dalam {post.QUEUE.relative_to(post.REPO)}")
            elif a.cmd == "payload":
                print(json.dumps(post.payload(post.get_entry(a.id), a.media_url, a.draft), ensure_ascii=False))
            else:
                r = post.mark(a.id, a.metricool_id, a.media_url, a.draft)
                print(f"direkod: {r['id']} -> {r['account']} @ {r['date']}")
        except Exception as e:
            print(f"!! {e}")
            return 1
        return 0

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
