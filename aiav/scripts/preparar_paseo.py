"""Prepara el paseo con scroll de una unidad: el video real del cliente, revelado y cortado en tramos.

El recorrido es el mismo del video que grabo el cliente: no se genera nada. Solo se
revela (una sola transformacion para toda la unidad), se recorta a 16:9 y se corta en
tramos, uno por parada. Los tramos comparten el cuadro del corte, asi que el ultimo
cuadro de uno y el primero del siguiente son el mismo pixel: no hay costura.

Sobre material real no se usa IA generativa: aca la IA solo corrige luz y color (el
mismo nivelado y el mismo grado para todos los cuadros de la unidad).

El encode es para scrub: keyframes muy juntos (-g 6) para que el currentTime se mueva
sin esperar, y el color marcado como BT.709 con curva sRGB y rango TV. Sin marcar, el
navegador pinta el video mas claro que el poster y el cambio se nota.

La config de la unidad (outputs/<slug>/paseo.json) define las paradas (cuadro del
video de origen, foco horizontal para el recorte vertical, copy) y el look.

uso: python scripts/preparar_paseo.py outputs/<slug>
"""
import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

import av
import cv2
import numpy as np

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))
import imageio_ffmpeg  # noqa: E402
import revelado  # noqa: E402

DEFAULTS = {
    "saltar": 0, "temporal": 0, "vaiven": 0, "nativo": False, "fundido": 0, "crf": 14,
    "exposicion": 0.0, "contraste": 0.08, "pie": 0.2, "hombro": 0.22, "negro": 0.01,
    "blanco": 0.965, "altas_desat": 0.3, "sombras_desat": 0.6, "limpiar_sombras": 0.8,
    "saturacion": 1.05, "vibrancia": 0.45, "verde_tono": 6, "verde_desat": 0.06,
    "azul_tono": 3, "azul_desat": 0.0, "split": 0.008, "suavidad": 0.7, "claridad": -0.15,
    "niebla": 0.08, "bloom": 0.4, "umbral": 0.4, "halacion": 0.10, "vineta": 0.12,
    "grano": 0.028, "grano_tam": 1.6, "grano_color": 0.1,
}


def a_lineal(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4).astype(np.float32)


def a_pantalla(x):
    x = np.clip(x, 0, None)
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - 0.055).astype(np.float32)


def nivelar(rgb8, exposicion, ganancia):
    """Ganancia por canal en luz lineal + exposicion. La misma para toda la unidad."""
    lin = a_lineal(rgb8.astype(np.float32) / 255)
    lin = lin * np.array([ganancia["r"], ganancia["g"], ganancia["b"]], np.float32)
    lin = lin * (2.0 ** exposicion)
    return (np.clip(a_pantalla(lin), 0, 1) * 255 + 0.5).astype(np.uint8)


def recorte_169(rgb):
    """Recorta a 16:9 sin estirar: se saca por ancho, nunca por alto."""
    h, w = rgb.shape[:2]
    nuevo = int(round(h * 16 / 9))
    if w > nuevo:
        x0 = (w - nuevo) // 2
        return rgb[:, x0 : x0 + nuevo]
    return rgb


def abrir_encoders(ffmpeg, final, paradas, ancho, alto, fps, crf, gop):
    procesos = []
    for n in range(len(paradas)):
        cmd = [
            ffmpeg, "-y", "-loglevel", "error",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{ancho}x{alto}", "-r", str(fps),
            "-i", "-",
            "-an",
            "-c:v", "libx264", "-preset", "medium", "-crf", str(crf),
            "-g", str(gop), "-keyint_min", str(gop), "-sc_threshold", "0",
            "-pix_fmt", "yuv420p",
            "-color_primaries", "bt709", "-color_trc", "iec61966-2-1",
            "-colorspace", "bt709", "-color_range", "tv",
            "-movflags", "+faststart+write_colr",
            str(final / f"paseo-{n + 1}.mp4"),
        ]
        procesos.append(subprocess.Popen(cmd, stdin=subprocess.PIPE))
    return procesos


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unidad", help="carpeta outputs/<slug>")
    ap.add_argument("--crf", type=int, default=25)
    ap.add_argument("--gop", type=int, default=6, help="fotogramas entre keyframes (para el scrub)")
    args = ap.parse_args()

    base = Path(args.unidad)
    cfg = json.loads((base / "paseo.json").read_text(encoding="utf-8"))
    final = base / "final"
    final.mkdir(parents=True, exist_ok=True)

    paradas = cfg["paradas"]
    cortes = [p["cuadro"] for p in paradas]
    fin = cfg["fin"]
    fps = cfg["fps"]
    ancho, alto = cfg["salida"]
    look = argparse.Namespace(**{**DEFAULTS, **cfg["look"]})
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    # "fuente": el video de trabajo. Por defecto el original; cuando el material es HDR
    # se apunta al intermedio ya convertido a SDR (ver el pipeline de la unidad).
    fuente = base / cfg.get("fuente", "video.mp4")

    with av.open(str(fuente)) as c:
        s = c.streams.video[0]
        origen_fps = float(s.average_rate)
        paso = max(1, int(round(origen_fps / fps)))

        # A que tramo va cada cuadro del origen: el tramo k cubre [corte[k], corte[k+1])
        # y comparte con el siguiente el cuadro del corte.
        procesos = abrir_encoders(ffmpeg, final, paradas, ancho, alto, fps, args.crf, args.gop)
        vin = revelado.vineta(alto, ancho, look.vineta)
        tramo = 0
        enviados = 0
        t0 = time.time()
        for i, f in enumerate(c.decode(video=0)):
            if i >= fin:
                break
            while tramo < len(paradas) - 1 and i >= cortes[tramo + 1]:
                tramo += 1
            if i % paso:
                continue
            rgb = recorte_169(f.to_ndarray(format="rgb24"))
            rgb = nivelar(rgb, cfg["exposicion"], cfg["ganancia"])
            # El grano se siembra con el numero de cuadro del origen: el mismo cuadro cae
            # siempre igual, asi el borde entre tramos es el mismo pixel.
            grano = revelado.Grano(rgb.shape[0], rgb.shape[1], rgb.shape[0] / 1440, seed=i)
            vin_n = revelado.vineta(rgb.shape[0], rgb.shape[1], look.vineta)
            out = revelado.revelar(rgb, look, grano, vin_n)
            # El revelado va a resolucion nativa: los radios son proporcionales a la altura,
            # asi que el resultado es el mismo que a 1080p y cuesta 4 veces menos.
            out = cv2.resize(out, (ancho, alto), interpolation=cv2.INTER_LANCZOS4)
            datos = np.ascontiguousarray(out).tobytes()
            procesos[tramo].stdin.write(datos)
            enviados += 1
            # El cuadro del corte se comparte: es el ultimo del tramo anterior y el
            # primero del siguiente. Por ahi no hay costura.
            if tramo > 0 and i == cortes[tramo]:
                procesos[tramo - 1].stdin.write(datos)
            if enviados % 60 == 0:
                print(f"  {enviados} cuadros  {time.time() - t0:.0f}s", flush=True)

    for p in procesos:
        p.stdin.close()
    for p in procesos:
        if p.wait() != 0:
            raise SystemExit("FALLO el encode de un tramo")

    for n in range(len(paradas)):
        dst = final / f"paseo-{n + 1}.mp4"
        with av.open(str(dst)) as c:
            st = c.streams.video[0]
            print(f"paseo-{n + 1}: {st.codec_context.width}x{st.codec_context.height} "
                  f"{float(st.average_rate):.2f} fps  {st.frames} cuadros  "
                  f"{dst.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
