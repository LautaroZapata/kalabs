import time
import os
from PIL import Image

t0 = time.time()
print("Importing rembg...")
from rembg import remove, new_session
print(f"rembg imported in {time.time()-t0:.2f}s")

input_path = "feed-fondos/paisaje-4-acero.png"
if os.path.exists(input_path):
    img = Image.open(input_path)
    print(f"Processing {input_path} ({img.size})...")
    # Resize to 1080x1350 if needed
    session = new_session("u2net")
    output = remove(img, session=session)
    os.makedirs("feed-fondos/capas", exist_ok=True)
    out_path = "feed-fondos/capas/paisaje-4-acero-sujeto.png"
    output.save(out_path)
    print(f"Saved cutout to {out_path} in {time.time()-t0:.2f}s")
