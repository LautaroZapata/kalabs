from PIL import Image
import numpy as np
import glob

for p in sorted(glob.glob("feed-fondos/capas/*-sujeto.png")):
    im = Image.open(p)
    arr = np.array(im)
    alpha = arr[:, :, 3]
    opaque_rows = np.where(alpha.max(axis=1) > 50)[0]
    opaque_cols = np.where(alpha.max(axis=0) > 50)[0]
    if len(opaque_rows) > 0 and len(opaque_cols) > 0:
        y_min, y_max = opaque_rows[0], opaque_rows[-1]
        x_min, x_max = opaque_cols[0], opaque_cols[-1]
        coverage = (alpha > 50).mean() * 100
        print(f"{p}:")
        print(f"  Size: {im.size}, Subject Bounding Box: X=[{x_min}, {x_max}], Y=[{y_min}, {y_max}], Coverage: {coverage:.1f}%")
