import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ALTERNATIVAS = [
    {
        "id": "alt-1-kenyahara",
        "prompt": "Minimalist fine art photograph of a single smooth white porcelain cylindrical pebble resting on a vast empty pale bone-white surface, soft diffused high-key daylight casting an ethereal faint shadow, extreme negative space, zen minimalism, art direction by Kenya Hara for MUJI, medium format film",
        "seed": 9201,
    },
    {
        "id": "alt-2-papelcrudo",
        "prompt": "Close-up flat lay photograph of authentic heavy off-white uncoated archival cotton paper, fine subtle tactile paper grain and fibers, soft neutral overhead daylight, completely flat minimal surface, studio documentation",
        "seed": 9202,
    },
    {
        "id": "alt-3-saville",
        "prompt": "Cinematic 35mm photograph of a precision optical glass prism and an anodized dark steel gauge resting on dark matte slate, soft dramatic directional light refracting a subtle pure spectrum of light, laboratory scientific aesthetic, Factory Records art direction by Peter Saville, Hasselblad 500C",
        "seed": 9203,
    },
    {
        "id": "alt-4-vignelli",
        "prompt": "High resolution macro photograph of technical blueprint drafting paper, ultra faint millimeter grid lines, clean flat lay, soft studio daylight, architectural drawing surface",
        "seed": 9204,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in ALTERNATIVAS:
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

    print("\n[OK] Todas las nuevas alternativas están listas!", flush=True)

if __name__ == "__main__":
    main()
