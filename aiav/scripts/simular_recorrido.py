"""Simula la cámara del motor de scroll para revisar el recorrido sin navegador.

Reproduce la matemática de `components/Recorrido.tsx` (misma Z, SOBRA, DESDE, COLA
y el mismo `colocar`/`pintar`) sobre las imágenes ya reveladas, y escribe los cuadros
de la transición. Sirve para dos cosas:

  1. ver el seam: cómo queda el pase entre dos escenas reales (en el material
     generado el encuadre final de la escena k ES el de la k+1; con fotos reales no,
     y hay que elegir el foco para que el fundido caiga bien);
  2. ver el encuadre vertical: en un lienzo de celular el mismo asset 16:9 recorta
     los costados, y eso hay que mirarlo antes de publicar.

uso: python scripts/simular_recorrido.py <carpeta de jpg> <salida> [--ancho 1600] [--alto 900] [--u 0,0.5,1]
"""
import argparse
import math
from pathlib import Path

from PIL import Image

Z = 2.2
SOBRA = 1.2
DESDE = 1 - math.log(SOBRA) / math.log(Z)
COLA = 0.4
FONDO = (31, 28, 24)


def tope(x):
    return min(1.0, max(0.0, x))


def suave(x):
    return x * x * (3 - 2 * x)


def colocar(lienzo, imgs, i, zoom, cx, cy, opacidad):
    if i >= len(imgs) or opacidad <= 0:
        return
    w, h = lienzo.size
    iw = max(w, (h * 16) / 9)
    ih = (iw * 9) / 16
    k = zoom * SOBRA
    dw, dh = iw * k, ih * k
    dx, dy = w / 2 - cx * iw * k, h / 2 - cy * ih * k
    esc = imgs[i].resize((max(1, round(dw)), max(1, round(dh))), Image.LANCZOS).convert("RGBA")
    esc.putalpha(round(255 * opacidad))
    lienzo.alpha_composite(esc, (round(dx), round(dy)))


def pintar(imgs, focos, u, w, h):
    lienzo = Image.new("RGBA", (w, h), FONDO + (255,))
    n = len(imgs)
    k = min(n - 1, int(math.floor(u)))
    l = u - k
    if k == n - 1:
        z = 1.12 ** (l / COLA)
        colocar(lienzo, imgs, k, z, 0.5, 0.5, 1)
    else:
        fx, fy = focos[k]
        zoom = Z**l
        cx = 0.5 + (fx - 0.5) * l
        cy = 0.5 + (fy - 0.5) * l
        colocar(lienzo, imgs, k, zoom, cx, cy, 1)
        funde = suave(tope((l - DESDE) / (1 - DESDE)))
        colocar(lienzo, imgs, k + 1, zoom / Z, 0.5 - Z * (fx - cx), 0.5 - Z * (fy - cy), funde)
    return lienzo.convert("RGB")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("imgs", help="carpeta con 01.jpg, 02.jpg, ...")
    ap.add_argument("salida")
    ap.add_argument("--focos", default="", help="foco de cada escena: x,y;x,y;...")
    ap.add_argument("--ancho", type=int, default=1600)
    ap.add_argument("--alto", type=int, default=900)
    ap.add_argument("--u", default="", help="valores de u a renderizar, separados por coma")
    args = ap.parse_args()

    carpeta = Path(args.imgs)
    salida = Path(args.salida)
    salida.mkdir(parents=True, exist_ok=True)
    imgs = [Image.open(p).convert("RGB") for p in sorted(carpeta.glob("*.jpg"))]
    focos = []
    if args.focos:
        for par in args.focos.split(";"):
            x, y = par.split(",")
            focos.append((float(x), float(y)))
    else:
        focos = [(0.5, 0.5)] * len(imgs)

    n = len(imgs)
    total = n - 1 + COLA
    if args.u:
        us = [float(v) for v in args.u.split(",")]
    else:
        us = [i / 12 for i in range(int(total * 12) + 1)]

    for u in us:
        img = pintar(imgs, focos, u, args.ancho, args.alto)
        img.save(salida / f"u{u:05.2f}.jpg", quality=90)
    print(f"{len(us)} cuadros en {salida}  ({args.ancho}x{args.alto})  DESDE={DESDE:.3f} total={total:.2f}")


if __name__ == "__main__":
    main()
