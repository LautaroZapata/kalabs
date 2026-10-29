import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ESCENAS_TEMATICAS = [
    {
        "id": "wade-tem-1-codigo",
        "prompt": "Cinematic 35mm photograph of a massive outdoor public art installation standing directly in shallow crystal clear turquoise water of a mountain lake, large-scale 3D sculptural bold geometric block letters spelling 'CODIGO' in vibrant satin vermilion orange and polished chrome, water gently lapping and splashing around the submerged base of each letter, crystal clear water ripples distorting the submerged parts, crisp inverted reflections on the water surface, smooth pebbles visible on the lake bed, distant mountains, natural bright daylight, Hasselblad 500C, Wade and Leta art direction, authentic tactile physical interaction between typography and water",
        "seed": 9601,
    },
    {
        "id": "wade-tem-2-sistemas",
        "prompt": "Cinematic 35mm photograph of a monumental large-scale 3D sculptural typographic installation on a rolling green hillside meadow, bold geometric block letters spelling 'SISTEMAS' in vibrant warm vermilion orange and cobalt blue lacquer, wild mountain grasses and colorful wildflowers actively growing around and intertwined with the base of the letters, natural afternoon golden sunlight with realistic crisp contact shadows on the green terrain, Hasselblad 500C, art installation by Wade and Leta and Leta Sobierajski, tangible physical presence in wild nature",
        "seed": 9602,
    },
    {
        "id": "wade-tem-3-data",
        "prompt": "Cinematic 35mm photograph of an enormous 3D sculptural installation physically wedged inside a dramatic red sandstone canyon, bold sculptural 3D block letters spelling 'DATA' made of liquid mirror chrome and vivid orange lacquer, the massive letters are physically embedded between the rugged rocky canyon walls with natural sand banked against their base, dramatic narrow shaft of golden sunlight cutting down through the slot canyon, sharp directional shadows, authentic dust in the air beam, Hasselblad medium format, art direction by Wade and Leta Paint Your Own Path, hyper-realistic physical integration into real geological formations",
        "seed": 9603,
    },
    {
        "id": "wade-tem-4-flujo",
        "prompt": "Cinematic 35mm photograph of a large-scale 3D typographic sculpture standing in a clear mountain river stream, bold sculptural smooth block letters spelling 'FLUJO' in glossy vermilion orange and polished stainless steel, fast crystal clear river water splashing and flowing around and through the base of the letters, wet rock boulders nestled against the sculpture, sun sparkling on the water ripples, lush green mossy riverbank, Hasselblad 500C, outdoor physical art installation in raw nature, Wade and Leta style",
        "seed": 9604,
    },
    {
        "id": "wade-tem-5-bots",
        "prompt": "Cinematic 35mm photograph of a monumental 3D sculptural typographic installation standing on vast golden desert sand dunes, oversized sculptural bold letters spelling 'BOTS' in glossy warm orange lacquer and sky blue, wind-blown desert sand physically drifting and burying the bottom portion of each letter, natural sand ripples flowing around the curved base of the letters, deep sun cast shadows on the rippled golden sand, clear blue desert sky, Hasselblad medium format photography, art direction by Wade and Leta in extreme nature",
        "seed": 9605,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in ESCENAS_TEMATICAS:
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

    print("\n[OK] Todas las escenas temáticas están listas!", flush=True)

if __name__ == "__main__":
    main()
