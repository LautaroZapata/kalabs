import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ESCENAS_WADE_LETA = [
    {
        "id": "wade-1-pradera",
        "prompt": "Cinematic 35mm photograph of a massive outdoor public art installation on a rolling green grass hill, large-scale 3D sculptural bold geometric block letters spelling 'KALABS' in vibrant satin vermilion orange and cobalt blue, tactile smooth lacquered finish, natural bright daylight, realistic crisp cast shadows across the green grass, blades of grass touching the base, wide angle view looking up at the sky, playful high-end art direction by Wade and Leta and Leta Sobierajski, hyper-realistic physical installation in real nature, Hasselblad 500C",
        "seed": 9401,
    },
    {
        "id": "wade-2-costa",
        "prompt": "Cinematic 35mm photograph of a large-scale sculptural 3D typographic installation erected on rugged dark ocean rocks on a coastal cliff, bold three-dimensional geometric block letters spelling 'KALABS' made of glossy vibrant orange and chrome lacquer, golden hour natural ocean light creating sharp reflections, sea spray mist in background, realistic cast shadows on wet coastal rocks, art direction by Wade and Leta, physical monumental art in wild nature",
        "seed": 9402,
    },
    {
        "id": "wade-3-dunas",
        "prompt": "Cinematic 35mm photograph of a monumental 3D sculptural installation standing on vast golden sand dunes, oversized sculptural geometric letters and shapes stacked in precarious balance in the style of Wade and Leta Paint Your Own Path, vibrant matte lacquer finish in rich warm orange and sky blue, fine wind-swept sand ripples around the base with natural deep shadows, clear blue desert sky, Hasselblad medium format photography, tangible physical presence",
        "seed": 9403,
    },
    {
        "id": "wade-4-bosque",
        "prompt": "Cinematic 35mm photograph of a vibrant large-scale 3D typographic sculpture standing in a misty mossy forest clearing, bold smooth sculptural block letters 'KALABS' in glossy warm vermilion and lilac, soft dappled sunlight filtering through tall pine trees creating light beams, moss and forest floor touching the base with realistic shadows, art direction by Wade and Leta, magical outdoor art installation in deep nature",
        "seed": 9404,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in ESCENAS_WADE_LETA:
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

    print("\n[OK] Todas las escenas Wade & Leta están listas!", flush=True)

if __name__ == "__main__":
    main()
