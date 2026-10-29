"""Genera las 5 fotos del mundo real para el nuevo feed de Kalabs."""
import shutil
import subprocess
import sys
import time
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, api, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

FOTOS = [
    {
        "id": "foto-1-arquitectura",
        "prompt": "Cinematic 35mm photograph of modern minimalist concrete architecture at late afternoon golden hour. Clean geometric lines, deep angular shadows cast on textured stone and glass facade, clear sky, documentary architectural photography style, Kodak Portra 400 film stock, authentic film grain, no CGI, natural sunlight",
        "width": 896,
        "height": 1152,
        "seed": 101,
        "byn": False,
    },
    {
        "id": "foto-2-noche",
        "prompt": "Cinematic 35mm still, POV from inside a moving car driving at night on a wet coastal city avenue, soft rain droplets on windshield catching amber sodium streetlights and red taillight streaks in motion. Rich moody dark shadows, warm glow, shallow depth of field, authentic film halation, quiet atmospheric cinema documentary, Portra 400, no CGI",
        "width": 896,
        "height": 1152,
        "seed": 202,
        "byn": False,
    },
    {
        "id": "foto-3-llaves",
        "prompt": "Close-up macro 35mm photograph of a heavy ring of vintage solid brass keys resting on a dark slate stone surface. Raking directional sidelight revealing scratches, metallic patina and authentic texture, deep natural shadows, shallow depth of field, tactile craftsmanship, Kodak Portra 400 film grain, no digital glow",
        "width": 896,
        "height": 1152,
        "seed": 303,
        "byn": False,
    },
    {
        "id": "foto-4-detalle",
        "prompt": "Macro detailed 35mm photograph of an authentic industrial metallic toggle switch and mechanical dial with embossed numbers. Fine brushed aluminium texture, warm northern window light from side, soft focus background, tangible engineering craftsmanship, Kodak Portra 400 film, documentary aesthetic",
        "width": 896,
        "height": 1152,
        "seed": 404,
        "byn": False,
    },
    {
        "id": "foto-5-byn",
        "prompt": "High contrast black and white 35mm street documentary photograph of an old historic stone corner building in Montevideo. Dramatic directional natural light, deep black shadows, bright textured highlights, authentic silver gelatin film grain, Tri-X 400 aesthetic, candid realism, no HDR",
        "width": 896,
        "height": 1152,
        "seed": 505,
        "byn": True,
    },
]

def main():
    print("Iniciando generación de las 5 fotos...", flush=True)
    asegurar_comfy()
    
    for f in FOTOS:
        fid = f["id"]
        cruda = LAB / "outputs" / f"{fid}_cruda.png"
        final = OUT_DIR / f"{fid}.png"
        
        if final.exists():
            print(f"Saltando {fid} (ya existe: {final})", flush=True)
            continue
        
        print(f"\n--- Generando {fid} ---", flush=True)
        wf = workflow("z_image_t2i_api.json")
        wf["5"]["inputs"]["text"] = f["prompt"]
        wf["7"]["inputs"].update(width=f["width"], height=f["height"])
        wf["8"]["inputs"].update(steps=8, seed=f["seed"])
        
        correr(wf, f"outputs/{fid}_cruda.png", ".png")
        
        # Revelado de film analógico
        print(f"Aplicando revelado a {fid}...", flush=True)
        cmd = [sys.executable, str(LAB / "scripts" / "revelado.py")]
        if f["byn"]:
            cmd += ["--saturacion", "0", "--vibrancia", "0", "--contraste", "1.15"]
        cmd += [str(cruda), str(final)]
        subprocess.run(cmd, check=True)
        print(f"[OK] Guardado: {final}", flush=True)

    print("\n[OK] Las 5 fotos estan listas en feed-fondos/!", flush=True)

if __name__ == "__main__":
    main()
