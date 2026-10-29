import os
import subprocess
import sys
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "scripts"))

from comfy_api import correr, workflow, asegurar_comfy

OUT_DIR = LAB.parent / "feed-fondos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ESCENAS_SURREAL = [
    {
        "id": "wade-sur-1-macro",
        "prompt": "Cinematic 35mm macro photograph, shallow depth of field, f/1.4 bokeh with blurred dewy grass blades in extreme foreground. Intimate ground-level camera angle focusing on an avant-garde surreal typographic sculpture at modest human scale resting on damp green moss. Surreal dreamlike fluid letterforms spelling 'CODIGO' made of iridescent opal blown glass and glowing liquid mercury, with tiny metallic droplets floating weightlessly a few millimeters above the organic curves. Soft magical golden hour sunlight, hyper-realistic nature fused with dreamlike fantasy art direction by Wade and Leta, Hasselblad 80mm",
        "seed": 9801,
    },
    {
        "id": "wade-sur-2-aerea",
        "prompt": "Cinematic aerial 35mm photograph, high-angle 60-degree drone view looking down onto a dramatic black volcanic sand beach with turquoise tide. A continuous sinuous Land Art typographic sculpture spelling 'FLUJO' weaving along the shoreline, constructed from sweeping tubular iridescent titanium ribbons and high-gloss vermilion lacquer. Ocean water gently flows through the looping curves creating white sea foam, casting long dramatic stylized late-afternoon shadows across the wet black sand. Visionary fantasy landscape by Wade and Leta and Olafur Eliasson",
        "seed": 9802,
    },
    {
        "id": "wade-sur-3-telefoto",
        "prompt": "Cinematic 135mm telephoto photograph, elegant off-center asymmetric composition following the rule of thirds. A surreal human-scale (1.8m tall) inflated biomorphic typographic sculpture spelling 'SISTEMAS' situated on an alpine meadow ridge. Voluptuous soft bulbous letterforms with a tactile matte peach-orange and lilac velvet finish, accented by translucent bioluminescent tendrils swaying in the mountain breeze among wild mountain flora. Majestic hazy snow-capped peaks compressed in the soft background, golden hour rim lighting, avant-garde fantasy sculpture by Wade and Leta and Neri Oxman",
        "seed": 9803,
    },
    {
        "id": "wade-sur-4-holandes",
        "prompt": "Cinematic 24mm wide angle photograph with a dynamic 15-degree Dutch angle tilt, shot from inside a narrow red sandstone slot canyon fissure looking up. An avant-garde futuristic sculpture at medium scale wedged within the rock strata spelling 'BOTS', sculpted from mirrored black obsidian and glowing translucent amber crystal in swept aerodynamic wing-like Möbius loops, refracting radiant sun flare prisms across the textured rock walls. Floating glowing mineral dust motes, tactile balance between ancient geological reality and speculative utopian design, art direction by Wade and Leta",
        "seed": 9804,
    },
]

def main():
    print("Asegurando ComfyUI...", flush=True)
    asegurar_comfy()

    for item in ESCENAS_SURREAL:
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

    print("\n[OK] Todas las escenas surrealistas están listas!", flush=True)

if __name__ == "__main__":
    main()
