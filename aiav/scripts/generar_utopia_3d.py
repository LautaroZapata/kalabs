import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ESCENAS_UTOPIA = [
    {
        "id": "wade-uto-1-flujo",
        "prompt": "Cinematic 35mm photograph of a utopian avant-garde public art installation standing in shallow ocean tide pools, surreal fluid tubular 3D typography spelling 'FLUJO', organic curving continuous glass tubes and dripping mirror chrome letterforms mimicking the motion of ocean waves and water eddies, sea spray splashing into the translucent curved hollows of the letters, turquoise water reflections, rugged dark basalt rocks, bright sunny day, art direction by Wade and Leta and Olafur Eliasson, disruptive futuristic biomimetic typography born from the sea",
        "seed": 9701,
    },
    {
        "id": "wade-uto-2-sistemas",
        "prompt": "Cinematic 35mm photograph of a utopian outdoor art installation deep in a misty pine forest, surreal inflated bulbous 3D sculptural typography spelling 'SISTEMAS', voluptuous organic curving letterforms with soft velvety vermilion orange and lilac lacquer finish, tapering tendrils and bulbous pods naturally intertwining with pine tree trunks and lush mossy ground, sunbeams piercing the morning mist, disruptive avant-garde nature-inspired typography by Wade and Leta and Neri Oxman, tactile photorealistic sculpture in wild forest",
        "seed": 9702,
    },
    {
        "id": "wade-uto-3-bots",
        "prompt": "Cinematic 35mm photograph of an avant-garde futuristic public art installation on high desert red sand dunes, aerodynamic parametric ribbon-like 3D typography spelling 'BOTS', continuous swept aerodynamic curves and looping toruses in iridescent warm vermilion lacquer and anodized gold, sculpted by desert winds, natural fine sand ripples swirling around the curved swooping base, dramatic late afternoon golden light, clear blue desert sky, art direction by Wade and Leta and Zaha Hadid, utopian wind-sculpted typography",
        "seed": 9703,
    },
    {
        "id": "wade-uto-4-codigo",
        "prompt": "Cinematic 35mm photograph of a monumental utopian typographic sculpture embedded inside a dramatic rocky canyon fissure, parametric layered curved 3D typography spelling 'CODIGO', sinuous stratified plates of burnt orange lacquer and mirror polished chrome echoing the natural curving geological rock strata of the canyon walls, fine dust motes illuminated by a sharp shaft of overhead sunlight, grounded on ancient canyon sand, visionary avant-garde Land Art installation by Wade and Leta",
        "seed": 9704,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in ESCENAS_UTOPIA:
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

        print(f"Revelando {fid}...", flush=True)
        subprocess.run([
            sys.executable,
            str(LAB / "scripts" / "revelado.py"),
            str(cruda),
            str(final_png),
        ], check=True)
        print(f"[OK] Guardado: {final_png}", flush=True)

    print("\n[OK] Todas las escenas utópicas están listas!", flush=True)

if __name__ == "__main__":
    main()
