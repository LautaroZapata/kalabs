import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy
from rembg import remove, new_session
from PIL import Image

OUT_DIR = LAB.parent / "feed-fondos"
CAPAS_DIR = OUT_DIR / "capas"
CAPAS_DIR.mkdir(parents=True, exist_ok=True)

NUEVAS_FOTOS = [
    {
        "id": "capa-monolito",
        "prompt": "Cinematic 35mm photograph of a massive solitary dark basalt stone monolith standing upright in an empty vast volcanic landscape, overcast dramatic moody sky with soft silver clouds, low angle heroic perspective, Kodak Portra 400 film grain, tactile weathered rock surface, expansive clean sky in upper half",
        "seed": 8801,
        "width": 896,
        "height": 1152,
    },
    {
        "id": "capa-pilar",
        "prompt": "Cinematic 35mm architectural photograph of a single sculptural monolithic brutalist concrete pillar outdoors, against an expansive soft overcast twilight sky, minimalist architectural photography, raking light showing rough concrete formwork grain, Kodak Portra 400, clean sky behind the top half",
        "seed": 8802,
        "width": 896,
        "height": 1152,
    },
]

def main():
    print("Asegurando ComfyUI...")
    asegurar_comfy()
    session = new_session("u2net")

    for f in NUEVAS_FOTOS:
        fid = f["id"]
        cruda = LAB / "outputs" / f"{fid}_cruda.png"
        final_png = OUT_DIR / f"{fid}.png"
        sujeto_png = CAPAS_DIR / f"{fid}-sujeto.png"

        if not final_png.exists():
            print(f"\n[ComfyUI] Generando {fid}...", flush=True)
            wf = workflow("z_image_t2i_api.json")
            wf["5"]["inputs"]["text"] = f["prompt"]
            wf["7"]["inputs"].update(width=f["width"], height=f["height"])
            wf["8"]["inputs"].update(steps=8, seed=f["seed"])
            correr(wf, f"outputs/{fid}_cruda.png", ".png")

            # Revelar
            subprocess.run([
                sys.executable,
                str(LAB / "scripts" / "revelado.py"),
                str(cruda),
                str(final_png)
            ], check=True)
            print(f"[OK] Revelado {final_png}", flush=True)

        # Extraer cutout
        if not sujeto_png.exists() and final_png.exists():
            print(f"[Rembg] Extrayendo sujeto {fid}...", flush=True)
            im = Image.open(final_png)
            cutout = remove(im, session=session)
            cutout.save(sujeto_png)
            print(f"[OK] Guardado {sujeto_png}", flush=True)

    print("\n[OK] Generación y capas completas!", flush=True)

if __name__ == "__main__":
    main()
