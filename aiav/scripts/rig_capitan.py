"""Corta al Capitán (pixel art) en piezas con punto de giro para el esqueleto del
Censo Celeste (prospectos/censopuerrul/components/Rig.tsx).

Entrada: outputs/celeste/capitan_pixel.png (740×924, fondo ya quitado; sale de
la semilla pixel_s47 de Z-Image).
Salida: public/personajes/capitan-<pieza>.webp (sin pérdida), capitan.webp
entero y lib/rig.json del censo (sólo la clave "capitan").

Mismo método que rig_puerrul.py: cajas en píxeles de la imagen, un píxel va a la
primera pieza cuya caja lo contiene (por eso los brazos van antes que el
cuerpo), y se achica a la mitad con vecino más cercano. Además:

- Los bordes de cada pieza se llevan a coordenadas pares antes de achicar, así
  cada pieza muestrea la misma grilla que la figura entera y el armado en
  reposo da exactamente capitan.webp.
- Brazos: la manga está pegada al torso hasta la axila. El brazo se queda con
  un disco alrededor del hombro más todo lo que está del lado de la mano de la
  recta que pasa por el pivote; la parte de arriba del hombro queda en el
  cuerpo. El cuerpo lleva debajo una copia de la mitad de arriba de ese disco,
  con contorno en el borde que da al brazo: al levantar el brazo el hombro
  sigue entero, sin hueco ni corte a la vista.
- Cabeza: el cuerpo lleva cuello debajo de la mandíbula, para que al inclinarla
  no se vea el fondo.
- Piernas: los muslos siguen por debajo del short hasta la cadera.
Los rellenos van siempre debajo de una pieza opaca, así que en reposo no se ven.

Uso: python scripts/rig_capitan.py  (deja también outputs/celeste/rig_prueba.jpg)
"""
import json
import os

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

LAB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CENSO = os.path.join(LAB, "..", "prospectos", "censopuerrul")
OUT = os.path.join(CENSO, "public", "personajes")
FUENTE = os.path.join(LAB, "outputs", "celeste", "capitan_pixel.png")
PRUEBA = os.path.join(LAB, "outputs", "celeste", "rig_prueba.jpg")
ESC = 0.5

CONTORNO = (7, 64, 85)  # azul petróleo del contorno de la camiseta
CUELLO = (228, 120, 82)  # sombra del cuello


def camiseta(r, g, b):
    return b > r


def negro(r, g, b):
    return np.maximum(np.maximum(r, g), b) <= 60


# Disco del hombro, en píxeles de la imagen. El cuerpo copia sólo la mitad de
# arriba (relleno "arriba"): con el disco entero, al levantar el brazo quedaba
# un muñón debajo. Probado contra pivote (172,268) y radio 45.
HOMBRO = {"r": 35, "relleno": "arriba"}
DEFS = [
    {"id": "brazo-izq", "caja": (0, 180, 210, 600), "menos": [(200, 180, 210, 356)],
     "hombro": {"eje": (-0.5, 0.866), **HOMBRO}, "pivote": (185, 250), "z": 3},
    {"id": "brazo-der", "caja": (535, 180, 740, 600), "menos": [(535, 180, 538, 356)],
     "hombro": {"eje": (0.5, 0.866), **HOMBRO}, "pivote": (559, 250), "z": 3},
    {"id": "cabeza", "caja": (250, 0, 490, 197), "menos_si": [((250, 180, 490, 197), camiseta)],
     "pivote": (367, 236), "z": 4},
    {"id": "piernas", "caja": (0, 600, 740, 924), "menos_si": [((0, 600, 740, 664), negro)],
     "pivote": (370, 600), "z": 0},
    {"id": "cuerpo", "caja": (0, 0, 740, 924), "pivote": (370, 490), "z": 2},
]


def disco(H, W, centro, r):
    yy, xx = np.mgrid[0:H, 0:W]
    return (xx - centro[0]) ** 2 + (yy - centro[1]) ** 2 <= r * r


def mascaras(full, defs=None):
    defs = defs or DEFS
    H, W = full.shape[:2]
    rgb = full[..., :3].astype(int)
    opaco = full[..., 3] > 0
    usado = np.zeros((H, W), bool)
    yy, xx = np.mgrid[0:H, 0:W]
    out = {}
    for p in defs:  # en orden: las primeras se quedan con lo que comparten
        x0, y0, x1, y1 = p["caja"]
        m = np.zeros((H, W), bool)
        m[y0:y1, x0:x1] = True
        for bx in p.get("menos", []):
            m[bx[1]:bx[3], bx[0]:bx[2]] = False
        for bx, f in p.get("menos_si", []):
            sub = np.zeros((H, W), bool)
            sub[bx[1]:bx[3], bx[0]:bx[2]] = True
            m &= ~(sub & f(rgb[..., 0], rgb[..., 1], rgb[..., 2]))
        if "hombro" in p:
            ex, ey = p["hombro"]["eje"]
            px, py = p["pivote"]
            lado_mano = (xx - px) * ex + (yy - py) * ey >= 0
            m &= disco(H, W, p["pivote"], p["hombro"]["r"]) | lado_mano
        m &= opaco & ~usado
        usado |= m
        out[p["id"]] = m
    assert usado.sum() == opaco.sum(), "quedaron píxeles sin pieza"
    return out


def capas(full, masc, defs=None):
    """Cada pieza a lienzo completo, con los rellenos ocultos debajo de otra."""
    H, W = full.shape[:2]
    lay = {}
    for k, m in masc.items():
        a = full.copy()
        a[~m, 3] = 0
        lay[k] = a
    defs = defs or DEFS
    cuerpo = lay["cuerpo"]
    # Hombros: copia del disco del brazo en el cuerpo, con contorno en el arco
    # que da al resto del brazo.
    for p in defs:
        if "hombro" not in p:
            continue
        mb = masc[p["id"]]
        dentro = mb & disco(H, W, p["pivote"], p["hombro"]["r"])
        if p["hombro"].get("relleno") == "arriba":  # sólo el lado del hombro de la recta
            yy, xx = np.mgrid[0:H, 0:W]
            ex, ey = p["hombro"]["eje"]
            dentro &= (xx - p["pivote"][0]) * ex + (yy - p["pivote"][1]) * ey < 0
        resto = mb & ~dentro
        borde = dentro & ndimage.binary_dilation(resto, iterations=10)
        cuerpo[dentro] = full[dentro]
        cuerpo[borde, :3] = CONTORNO
    # Cuello debajo de la mandíbula.
    cu = masc["cabeza"].copy()
    cu[:160, :] = False
    cu[:, :305] = False
    cu[:, 433:] = False
    cuerpo[cu, :3] = CUELLO
    cuerpo[cu, 3] = 255
    # Muslos debajo del short, hasta la cadera.
    pi = lay["piernas"]
    mp, mc = masc["piernas"], masc["cuerpo"]
    for x in range(W):
        ys = np.nonzero(mp[:, x])[0]
        if not len(ys) or not 630 <= ys[0] <= 664:
            continue
        t = ys[0]
        color = full[min(t + 4, H - 1), x]
        for y in range(600, t):
            if mc[y, x]:
                pi[y, x] = color
    return lay


def guardar(full, lay, defs=None, out=None):
    defs = defs or DEFS
    out = out or OUT
    H, W = full.shape[:2]
    meta = {"ancho": round(W * ESC), "alto": round(H * ESC), "piezas": []}
    for p in defs:
        pi = Image.fromarray(lay[p["id"]])
        bb = pi.getbbox()
        if not bb:
            continue
        # Bordes pares: la pieza achicada muestrea la misma grilla que la figura.
        bb = (bb[0] // 2 * 2, bb[1] // 2 * 2, -(-bb[2] // 2) * 2, -(-bb[3] // 2) * 2)
        pi = pi.crop(bb).resize(((bb[2] - bb[0]) // 2, (bb[3] - bb[1]) // 2), Image.NEAREST)
        pi.save(os.path.join(out, f"capitan-{p['id']}.webp"), lossless=True, quality=100, method=6)
        px, py = p["pivote"]
        meta["piezas"].append({
            "id": p["id"], "x": bb[0] // 2, "y": bb[1] // 2, "w": pi.width, "h": pi.height,
            "px": round((px - bb[0]) * ESC), "py": round((py - bb[1]) * ESC), "z": p["z"],
        })
    entero = Image.fromarray(full).resize((round(W * ESC), round(H * ESC)), Image.NEAREST)
    entero.save(os.path.join(out, "capitan.webp"), lossless=True, quality=100, method=6)
    return meta


# ---------- prueba: armado en reposo y poses ----------

def armar(meta, giros, margen=90, out=None):
    """Compone las piezas guardadas; giros = {id: grados como en CSS (horario)}."""
    out = out or OUT
    W, H = meta["ancho"] + 2 * margen, meta["alto"] + 2 * margen
    lienzo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for p in sorted(meta["piezas"], key=lambda q: q["z"]):
        im = Image.open(os.path.join(out, f"capitan-{p['id']}.webp")).convert("RGBA")
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        capa.paste(im, (p["x"] + margen, p["y"] + margen))
        g = giros.get(p["id"], 0)
        if g:
            capa = capa.rotate(-g, resample=Image.NEAREST, center=(p["x"] + p["px"] + margen, p["y"] + p["py"] + margen))
        lienzo.alpha_composite(capa)
    return lienzo


def prueba(meta):
    margen = 90
    entero = Image.open(os.path.join(OUT, "capitan.webp")).convert("RGBA")
    reposo = armar(meta, {}, margen)
    ref = Image.new("RGBA", reposo.size, (0, 0, 0, 0))
    ref.paste(entero, (margen, margen))
    a, b = np.array(reposo), np.array(ref)
    distintos = int((np.any(a != b, axis=2) & ((a[..., 3] > 0) | (b[..., 3] > 0))).sum())
    poses = [
        ("reposo", {}),
        ("arriba", {"brazo-izq": 150, "brazo-der": -150, "cabeza": -10}),
        ("al reves", {"brazo-izq": -150, "brazo-der": 150, "cabeza": 10}),
        ("señala", {"brazo-izq": 28, "brazo-der": -95, "cabeza": 6}),
    ]
    k = 2
    celdas = []
    for nombre, g in poses:
        im = armar(meta, g, margen)
        fondo = Image.new("RGBA", im.size, (18, 22, 34, 255))
        fondo.alpha_composite(im)
        fondo = fondo.convert("RGB").resize((im.width * k, im.height * k), Image.NEAREST)
        ImageDraw.Draw(fondo).text((10, 8), nombre, fill=(255, 255, 255))
        if nombre == "reposo":
            ImageDraw.Draw(fondo).text((10, 22), f"distintos al entero: {distintos}", fill=(255, 255, 255))
        celdas.append(fondo)
    hoja = Image.new("RGB", (sum(c.width for c in celdas) + 10 * (len(celdas) - 1), celdas[0].height), (0, 0, 0))
    x = 0
    for c in celdas:
        hoja.paste(c, (x, 0))
        x += c.width + 10
    hoja.save(PRUEBA, quality=90)
    return distintos


def main():
    os.makedirs(OUT, exist_ok=True)
    full = np.array(Image.open(FUENTE).convert("RGBA"))
    full[full[..., 3] == 0] = 0
    masc = mascaras(full)
    lay = capas(full, masc)
    meta = guardar(full, lay)
    with open(os.path.join(CENSO, "lib", "rig.json"), "w") as f:
        json.dump({"capitan": meta}, f, indent=1)
    distintos = prueba(meta)
    print("capitan", meta["ancho"], "×", meta["alto"], "· piezas", [p["id"] for p in meta["piezas"]])
    print("armado en reposo vs entero, píxeles distintos:", distintos, "· prueba en", PRUEBA)


if __name__ == "__main__":
    main()
