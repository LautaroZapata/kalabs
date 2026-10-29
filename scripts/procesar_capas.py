import os
import time
from PIL import Image
from rembg import remove, new_session

session = new_session("u2net")
os.makedirs("feed-fondos/capas", exist_ok=True)

targets = [
    ("feed-fondos/paisaje-4-acero.png", "feed-fondos/capas/acero-sujeto.png"),
    ("feed-fondos/paisaje-2-hormigon.png", "feed-fondos/capas/hormigon-sujeto.png"),
    ("feed-fondos/foto-1-arquitectura.png", "feed-fondos/capas/arquitectura-sujeto.png"),
    ("feed-fondos/foto-4-detalle.png", "feed-fondos/capas/detalle-sujeto.png"),
    ("feed-fondos/paisaje-1-horizonte.png", "feed-fondos/capas/horizonte-sujeto.png"),
]

for src, dst in targets:
    if os.path.exists(src):
        t0 = time.time()
        img = Image.open(src)
        print(f"Extracting {src}...")
        cutout = remove(img, session=session)
        cutout.save(dst)
        print(f"  -> Saved {dst} ({time.time()-t0:.2f}s)")
