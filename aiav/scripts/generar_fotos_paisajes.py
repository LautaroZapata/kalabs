"""Genera 4 fotos donde predomina el paisaje o el objeto monumental."""
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

FOTOS = [
    {
        "id": "paisaje-1-horizonte",
        "prompt": "Breathtaking cinematic 35mm photograph of a vast coastal horizon at sunset, calm dark water, dramatic atmospheric misty overcast sky, minimalist landscape photography style, Kodak Portra 400 film grain, expansive quiet composition, authentic film halation, fine art nature documentary, negative space in sky",
        "width": 896,
        "height": 1152,
        "seed": 701,
    },
    {
        "id": "paisaje-2-hormigon",
        "prompt": "Cinematic 35mm architectural photograph of a massive brutalist concrete monolith wall outdoors, sharp angular raking sunlight casting deep geometric shadow across textured rough concrete surface, clear quiet sky, minimalist architectural photography, Kodak Portra 400, tactile stone grain",
        "width": 896,
        "height": 1152,
        "seed": 702,
    },
    {
        "id": "paisaje-3-ruta",
        "prompt": "Cinematic 35mm photograph of an empty asphalt two-lane highway disappearing into morning fog and distant hills, road markings leading into perspective, quiet atmospheric landscape, soft diffuse dawn light, Kodak Portra 400, fine film texture, cinematic wide shot",
        "width": 896,
        "height": 1152,
        "seed": 703,
    },
    {
        "id": "paisaje-4-acero",
        "prompt": "Close-up sculptural photograph of a heavy solid brushed steel mechanical part with chamfered edges, resting on dark textured stone, single soft directional light creating an elegant specular metallic highlight and deep velvety shadows, 35mm film grain, tactile materiality",
        "width": 896,
        "height": 1152,
        "seed": 704,
    },
]

def main():
    print("Iniciando generación de fotos de paisajes y objetos...", flush=True)
    asegurar_comfy()

    for f in FOTOS:
        fid = f["id"]
        cruda = LAB / "outputs" / f"{fid}_cruda.png"
        final = OUT_DIR / f"{fid}.png"

        if final.exists():
            print(f"Saltando {fid} (ya existe)", flush=True)
            continue

        print(f"\n--- Generando {fid} ---", flush=True)
        wf = workflow("z_image_t2i_api.json")
        wf["5"]["inputs"]["text"] = f["prompt"]
        wf["7"]["inputs"].update(width=f["width"], height=f["height"])
        wf["8"]["inputs"].update(steps=8, seed=f["seed"])

        correr(wf, f"outputs/{fid}_cruda.png", ".png")

        print(f"Aplicando revelado a {fid}...", flush=True)
        cmd = [sys.executable, str(LAB / "scripts" / "revelado.py"), str(cruda), str(final)]
        subprocess.run(cmd, check=True)
        print(f"[OK] Guardado: {final}", flush=True)

    print("\n[OK] Todas las fotos de paisajes estan listas!", flush=True)

if __name__ == "__main__":
    main()
