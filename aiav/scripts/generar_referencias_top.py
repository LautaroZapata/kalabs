import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

REFERENCIAS = [
    {
        "id": "ref-1-borsche",
        "prompt": "Cinematic 35mm architectural detail photograph of a stark brutalist raw concrete wall corner outdoors, razor sharp angular shadow cutting diagonally across textured grey concrete, cold diffuse overcast daylight, minimalist fine art architectural photography, Kodak Portra 400 fine grain, high contrast, tangible tactile stone texture, austere and sculptural",
        "seed": 9101,
    },
    {
        "id": "ref-2-actualsource",
        "prompt": "Close-up documentary photograph of a minimalist heavy hardcover design monograph book bound in coarse dark charcoal buckram cloth, lying on a polished raw concrete studio table, soft diffused natural daylight from a high window, tactile linen weave texture, clean crisp paper block edges, Hasselblad medium format camera, shallow depth of field, quiet studio still life",
        "seed": 9102,
    },
    {
        "id": "ref-3-collins",
        "prompt": "Cinematic 35mm street photograph of a large blank white wheatpaste paper poster pasted onto a rough brutalist concrete gallery wall on a city street, visible paper wrinkles and authentic dried paste texture, diffuse overcast daylight, architectural urban context, Leica M6 35mm film photography, tactile gritty realism",
        "seed": 9103,
    },
    {
        "id": "ref-4-basicagency",
        "prompt": "Sculptural studio photograph of a precision machined matte dark titanium monolith with chamfered edges, resting on dark textured basalt stone slab, single soft directional studio key light creating subtle edge specular highlights and deep velvety black shadows, 35mm film grain, luxury industrial hardware aesthetic",
        "seed": 9104,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in REFERENCIAS:
        fid = item["id"]
        cruda = LAB / "outputs" / f"{fid}_cruda.png"
        final_png = OUT_DIR / f"{fid}.png"

        if final_png.exists():
            print(f"[Saltando] {fid} ya existe.", flush=True)
            continue

        if not cruda.exists():
            print(f"\n[ComfyUI] Generando {fid}...", flush=True)
            wf = workflow("z_image_t2i_api.json")
            wf["5"]["inputs"]["text"] = item["prompt"]
            wf["7"]["inputs"].update(width=896, height=1152)
            wf["8"]["inputs"].update(steps=8, seed=item["seed"])
            correr(wf, f"outputs/{fid}_cruda.png", ".png")
        else:
            print(f"\n[Cruda existente] Revelando {fid}...", flush=True)

        print(f"Revelando {fid}...", flush=True)
        subprocess.run([
            sys.executable,
            str(LAB / "scripts" / "revelado.py"),
            str(cruda),
            str(final_png),
        ], check=True)
        print(f"[OK] Guardado: {final_png}", flush=True)

    print("\n[OK] Todas las imágenes de referencia están listas!", flush=True)

if __name__ == "__main__":
    main()
