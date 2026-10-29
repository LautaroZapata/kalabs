"""Prepara los keyframes de un recorrido a partir del video original del cliente.

Cada keyframe sale de un CUADRO del video (nada generado). Sobre ese cuadro se hace:

  1. recorte 16:9 sin estirar, con el sujeto en el tercio;
  2. nivelado: exposición y balance de blancos MANUALES, los MISMOS valores para
     todos los keyframes de la unidad (los interiores se ven amarillos y el exterior
     azul si el celu compensa distinto en cada ambiente: una sola transformación los
     deja comparables, y no aplana la diferencia real de luz entre ambientes);
  3. reescalado a la resolución de publicación (Lanczos: interpola, no inventa
     detalle) y guardado como JPG.

No hay auto-level por cuadro: los valores salen del JSON, no de la imagen.

El JSON de la unidad (outputs/<slug>/recorte.json):
{
  "exposicion": 0.12,                       # EV, uno para toda la unidad
  "ganancia": {"r": 0.878, "g": 0.911, "b": 1.0},   # en luz lineal
  "salida": [1920, 1080],
  "escenas": [
    {"n": 1, "cuadro": 119, "recorte": [0, 48, 704, 444], "foco": [0.55, 0.26]}
  ]
}

uso: python scripts/preparar_recorrido.py outputs/<slug>
"""
import argparse
import json
from pathlib import Path

import av
import cv2
import numpy as np


def a_lineal(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4).astype(np.float32)


def a_pantalla(x):
    x = np.clip(x, 0, None)
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - 0.055).astype(np.float32)


def nivelar(rgb, exposicion, ganancia):
    """Una sola transformación para todo el lote: ganancia por canal en lineal + exposición."""
    lin = a_lineal(rgb.astype(np.float32) / 255)
    lin = lin * np.array([ganancia["r"], ganancia["g"], ganancia["b"]], np.float32)
    lin = lin * (2.0 ** exposicion)
    out = a_pantalla(lin)
    return (np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)


def extraer(video, indices):
    """Devuelve {indice: rgb} para los cuadros pedidos."""
    pedidos = set(indices)
    out = {}
    with av.open(str(video)) as c:
        for i, f in enumerate(c.decode(video=0)):
            if i in pedidos:
                out[i] = f.to_ndarray(format="rgb24")
            if len(out) == len(pedidos):
                break
    faltan = pedidos - set(out)
    if faltan:
        raise SystemExit(f"el video no tiene los cuadros {sorted(faltan)}")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unidad", help="carpeta outputs/<slug>")
    ap.add_argument("--calidad", type=int, default=95, help="calidad JPEG de key/")
    args = ap.parse_args()

    base = Path(args.unidad)
    cfg = json.loads((base / "recorte.json").read_text(encoding="utf-8"))
    key = base / "key"
    key.mkdir(parents=True, exist_ok=True)

    cuadros = extraer(base / "video.mp4", [e["cuadro"] for e in cfg["escenas"]])
    ancho, alto = cfg["salida"]

    for e in cfg["escenas"]:
        rgb = cuadros[e["cuadro"]]
        x0, y0, x1, y1 = e["recorte"]
        if (x1 - x0) * 9 != (y1 - y0) * 16:
            raise SystemExit(f"escena {e['n']}: el recorte no es 16:9")
        rgb = rgb[y0:y1, x0:x1]
        rgb = nivelar(rgb, cfg["exposicion"], cfg["ganancia"])
        rgb = cv2.resize(rgb, (ancho, alto), interpolation=cv2.INTER_LANCZOS4)
        dst = key / f"{e['n']:02d}.jpg"
        cv2.imwrite(str(dst), cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, args.calidad])
        f = e["foco"]
        print(f"escena {e['n']}: cuadro {e['cuadro']}  recorte {x1-x0}x{y1-y0} -> {ancho}x{alto}  foco [{f[0]:.3f}, {f[1]:.3f}]  {dst.name}")


if __name__ == "__main__":
    main()
