import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

HARA_PHOTOS = [
    {
        "id": "hara-1-horizonte",
        "prompt": "Cinematic 35mm photograph of an immense vast flat desert horizon at dawn, extremely low horizon line in the bottom 15 percent of the frame, 85 percent of the frame is vast misty pearlescent bone-white sky with subtle atmospheric fog, serene quiet landscape, Kodak Portra 160 fine grain, poetic emptiness, fine art landscape photography by Kenya Hara for MUJI Horizon, tranquil and sublime",
        "seed": 9301,
    },
    {
        "id": "hara-2-sombra",
        "prompt": "Sculptural still life photograph of a single geometric white honed travertine cube resting on an expansive pale bone-white textured paper plane, soft directional morning light casting a delicate long soft shadow across the surface, subtle paper fiber texture, zen minimalist art direction, Takeo Paper Show Subtle by Kenya Hara, Hasselblad medium format, serene",
        "seed": 9302,
    },
    {
        "id": "hara-3-arquitectura",
        "prompt": "Minimalist 35mm architectural photograph of a smooth pale concrete interior wall with a single vertical slot opening letting in a soft ethereal ray of morning light, quiet meditative space, Tadao Ando and Kenya Hara aesthetic, tactile subtle wall texture, vast empty space, Kodak Portra 400, peaceful and profound",
        "seed": 9303,
    },
    {
        "id": "hara-4-cilindro",
        "prompt": "Close-up fine art photograph of a solid matte brushed silver aluminum cylinder resting horizontally on an expansive smooth bone white surface, soft high-key daylight, delicate soft contact shadow, extreme negative space, sculptural precision industrial design object, art direction by Hara Design Institute, Hasselblad 500C",
        "seed": 9304,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in HARA_PHOTOS:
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

    print("\n[OK] Todas las imágenes Kenya Hara están listas!", flush=True)

if __name__ == "__main__":
    main()
