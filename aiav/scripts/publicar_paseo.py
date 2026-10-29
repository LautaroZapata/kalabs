"""Publica el paseo de una unidad: pósters desde los MP4, datos.json y copia al sitio.

El poster de cada parada es el PRIMER FOTOGRAMA de su clip, sacado del propio MP4:
por eso encaja exactamente con el video y el cambio no se nota mientras carga. Se
extrae con el rango BT.709 (tv) a rango completo, que es como el navegador pinta el
video: sin esa conversion el poster sale mas claro que el clip.

Uso:
  python scripts/publicar_paseo.py outputs/<slug> <sitio> [--calidad 82]

El sitio recibe:
  public/video/<slug>/paseo-N.mp4      los clips
  public/recorrido/<slug>/NN.webp      los posteres
  data/recorrido/<slug>.json           el bloque de recorrido
"""
import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
from PIL import Image

LAB = Path(__file__).resolve().parents[1]


def poster(clip, dst, ffmpeg, calidad):
    """Primer fotograma del clip, del rango de television a rango completo, y a WebP."""
    tmp = dst.with_suffix(".tmp.png")
    subprocess.run(
        [
            ffmpeg, "-y", "-loglevel", "error", "-i", str(clip),
            "-frames:v", "1",
            "-vf", "scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24",
            str(tmp),
        ],
        check=True,
    )
    Image.open(tmp).convert("RGB").save(dst, "WEBP", quality=calidad, method=6)
    tmp.unlink()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unidad", help="carpeta outputs/<slug>")
    ap.add_argument("sitio", help="carpeta del sitio (prospectos/<algo>)")
    ap.add_argument("--calidad", type=int, default=82, help="calidad del WebP del poster")
    args = ap.parse_args()

    base = Path(args.unidad)
    sitio = Path(args.sitio)
    cfg = json.loads((base / "paseo.json").read_text(encoding="utf-8"))
    slug = cfg["slug"]
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

    dest_clip = sitio / "public" / "video" / slug
    dest_poster = sitio / "public" / "recorrido" / slug
    dest_datos = sitio / "data" / "recorrido"
    for d in (dest_clip, dest_poster, dest_datos):
        d.mkdir(parents=True, exist_ok=True)

    paradas = []
    for i, p in enumerate(cfg["paradas"]):
        n = i + 1
        clip = base / "final" / f"paseo-{n}.mp4"
        if not clip.exists():
            raise SystemExit(f"FALTA {clip}")
        shutil.copy2(clip, dest_clip / f"paseo-{n}.mp4")
        poster(clip, dest_poster / f"{n:02d}.webp", ffmpeg, args.calidad)
        paradas.append(
            {
                "id": p.get("id", f"parada-{n}"),
                "lugar": p["lugar"],
                "clip": f"/video/{slug}/paseo-{n}.mp4",
                "focus": p["focus"],
                "poster": f"/recorrido/{slug}/{n:02d}.webp",
                "alt": p.get("alt", p["titulo"]),
                "titulo": p["titulo"],
                "texto": p["texto"],
            }
        )

    datos = {"slug": slug, "titulo": cfg.get("titulo", slug), "paradas": paradas}
    texto = json.dumps(datos, indent=2, ensure_ascii=False) + "\n"
    (base / "datos.json").write_text(texto, encoding="utf-8")
    (dest_datos / f"{slug}.json").write_text(texto, encoding="utf-8")

    total = sum(f.stat().st_size for f in dest_clip.iterdir()) + sum(
        f.stat().st_size for f in dest_poster.iterdir()
    )
    print(f"{slug}: {len(paradas)} paradas  clips+pósteres = {total / 1024 / 1024:.2f} MB")
    for f in sorted(dest_clip.iterdir()) + sorted(dest_poster.iterdir()):
        print(f"  {f.name}  {f.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
