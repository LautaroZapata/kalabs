"""Inspección de un video de recorrido: nitidez por cuadro, cortes, exposición y hoja de contactos.

Sirve para elegir keyframes sobre material real (un video de un celular recorriendo la
propiedad). No modifica el video: sólo lo lee y escribe hojas de contactos y un CSV
con las medidas por cuadro, para decidir a ojo.

La nitidez se mide con la varianza del laplaciano (OpenCV): en un cuadro movido o
desenfocado el valor cae. El corte se detecta con la distancia entre histogramas
consecutivos: un corte duro (fondo que cambia entero) dispara el valor; una
caminata continua no.

uso: python scripts/analisis_recorrido.py <video> <salida> [--fps 1] [--ancho 480]
"""
import argparse
import csv
from pathlib import Path

import av
import cv2
import numpy as np


def leer_cuadros(ruta):
    with av.open(str(ruta)) as c:
        s = c.streams.video[0]
        fps = float(s.average_rate)
        for f in c.decode(video=0):
            yield f.to_ndarray(format="bgr24"), f.pts * float(s.time_base)


def medidas(img):
    gris = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    nitidez = float(cv2.Laplacian(gris, cv2.CV_64F).var())
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    return {
        "nitidez": nitidez,
        "luma": float(gris.mean()),
        "altas": float((gris >= 250).mean() * 100),
        "sombras": float((gris <= 5).mean() * 100),
        "saturado": float((hsv[:, :, 1] >= 250).mean() * 100),
    }


def distancia_hist(ha, hb):
    cv2.normalize(ha, ha)
    cv2.normalize(hb, hb)
    return float(cv2.compareHist(ha, hb, cv2.HISTCMP_BHATTACHARYYA))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("salida")
    ap.add_argument("--fps", type=float, default=1.0, help="cuadros por hoja de contactos")
    ap.add_argument("--ancho", type=int, default=480, help="ancho de cada miniatura")
    ap.add_argument("--corte", type=float, default=0.30, help="umbral de distancia de histograma")
    args = ap.parse_args()

    out = Path(args.salida)
    out.mkdir(parents=True, exist_ok=True)
    video = Path(args.video)

    filas = []
    hist = None
    cortes = []
    d = 0.0
    n = 0
    for img, pts in leer_cuadros(video):
        m = medidas(img)
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        hh = cv2.calcHist([hsv], [0, 1], None, [32, 32], [0, 256, 0, 256])
        if hist is not None:
            d = distancia_hist(hist, hh)
            if d > args.corte:
                cortes.append((n, d))
        hist = hh
        m.update({"cuadro": n, "hist": round(d, 4)})
        filas.append(m)
        n += 1

    with (out / "medidas.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["cuadro", "hist", "nitidez", "luma", "altas", "sombras", "saturado"])
        w.writeheader()
        for r in filas:
            w.writerow({k: (round(r[k], 4) if isinstance(r[k], float) else r[k]) for k in w.fieldnames})

    nitideces = sorted((r["nitidez"] for r in filas), reverse=True)
    mejor = nitideces[len(nitideces) // 10]
    print(f"{n} cuadros  nitidez p90={mejor:.1f}  mediana={sorted(r['nitidez'] for r in filas)[n // 2]:.1f}")
    print(f"cortes: {len(cortes)}  {[c[0] for c in cortes][:20]}")
    for i, r in enumerate(filas):
        if r["nitidez"] >= mejor:
            print(f"  cuadro {i:5d}  nitidez {r['nitidez']:8.1f}  luma {r['luma']:5.1f}  altas {r['altas']:5.2f}%  sombras {r['sombras']:5.2f}%")

    # Hoja de contactos: un cuadro cada N, en mosaico.
    with av.open(str(video)) as c:
        vfps = float(c.streams.video[0].average_rate)
    paso = max(1, int(round(vfps / args.fps)))
    con = av.open(str(video))
    sel = []
    for i, f in enumerate(con.decode(video=0)):
        if i % paso == 0:
            sel.append((i, f.to_ndarray(format="bgr24")))
    con.close()
    mini = []
    for i, img in sel:
        h = int(img.shape[0] * args.ancho / img.shape[1])
        mini.append(cv2.resize(img, (args.ancho, h), interpolation=cv2.INTER_AREA))
    th, tw = mini[0].shape[:2]
    cols = 6
    filas_ = (len(mini) + cols - 1) // cols
    hoja = np.zeros((filas_ * th, cols * tw, 3), np.uint8)
    for i, m in enumerate(mini):
        f_, c_ = divmod(i, cols)
        hoja[f_ * th : (f_ + 1) * th, c_ * tw : (c_ + 1) * tw] = m
    cv2.imwrite(str(out / "contacto.jpg"), hoja, [cv2.IMWRITE_JPEG_QUALITY, 88])
    print(f"hoja: {out / 'contacto.jpg'}  ({len(mini)} cuadros)")


if __name__ == "__main__":
    main()
