import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ESCENAS_INTEGRADAS = [
    {
        "id": "wade-int-1-agua",
        "prompt": "Cinematic 35mm photograph of a massive outdoor public art installation standing directly in shallow crystal clear turquoise water of a tranquil alpine lake, large-scale 3D sculptural bold letters spelling 'KALABS' in vibrant satin vermilion orange and polished chrome, water gently lapping and splashing around the submerged base of each letter, crystal clear water ripples distorting the submerged parts, crisp inverted reflections on the water surface, smooth pebbles visible on the lake bed beneath the water, surrounded by dramatic distant mountains, bright natural sunlight, Hasselblad 500C, Wade and Leta art direction, authentic tactile physical interaction between sculpture and water",
        "seed": 9501,
    },
    {
        "id": "wade-int-2-roca",
        "prompt": "Cinematic 35mm photograph of an enormous 3D sculptural typographic installation physically wedged inside a dramatic red sandstone canyon, bold sculptural 3D block letters spelling 'KALABS' made of glossy vibrant orange lacquer and lilac, the massive letters are physically embedded between the rocky canyon walls with natural sand banked against their base, dramatic narrow shaft of golden sunlight cutting down through the slot canyon casting sharp directional shadows across the letters and canyon walls, authentic dust motes in the air beam, Hasselblad medium format, art direction by Wade and Leta Paint Your Own Path, hyper-realistic physical integration into real geological formations",
        "seed": 9502,
    },
    {
        "id": "wade-int-3-flores",
        "prompt": "Cinematic 35mm photograph of a large-scale 3D sculptural art installation in an untamed alpine meadow, bold geometric 3D letters spelling 'KALABS' in vibrant warm vermilion and cobalt blue satin finish, wild tall grasses and colorful mountain wildflowers actively growing around and intertwined with the base and crevices of the physical letterforms, blades of grass bending against the letters in the gentle breeze, natural afternoon golden hour sunlight with realistic contact shadows on the uneven soil, Hasselblad 500C, tactile physical outdoor installation in wild nature, Wade and Leta aesthetic",
        "seed": 9503,
    },
    {
        "id": "wade-int-4-arena",
        "prompt": "Cinematic 35mm photograph of a monumental 3D typographic sculpture partially submerged in golden desert sand dunes, oversized sculptural bold letters spelling 'KALABS' in glossy warm orange and polished chrome, wind-blown desert sand physically drifting and burying the lower third of the letters, natural sand ripples flowing seamlessly around the curved base of each letter, deep sun cast shadows on the rippled sand, clear sky with soft haze, Hasselblad medium format, art installation by Wade and Leta in extreme nature, tangible photorealistic physical interaction with wind and sand",
        "seed": 9504,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in ESCENAS_INTEGRADAS:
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

    print("\n[OK] Todas las escenas integradas están listas!", flush=True)

if __name__ == "__main__":
    main()
