# Режет референс на крупные фрагменты (×2) для разбора деталей. Запуск: blender -b -P crop_ref.py
import bpy, os, numpy as np
here = os.path.dirname(os.path.abspath(__file__))
im = bpy.data.images.load(os.path.join(here, "reference.webp"))
w, h = im.size
a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1]
def save(name, x0, y0, x1, y1, k=2):
    c = a[y0:y1, x0:x1]
    c = np.repeat(np.repeat(c, k, 0), k, 1)
    o = bpy.data.images.new(name, c.shape[1], c.shape[0], alpha=True)
    o.pixels.foreach_set(np.ascontiguousarray(c[::-1]).ravel())
    o.filepath_raw = os.path.join(here, "renders", "ref", name + ".png"); o.file_format = "PNG"; o.save()
print(w, h)
save("line1", 60, 90, 420, 560)
save("line2", 410, 100, 770, 660)
save("line3", 750, 160, 1000, 590)
save("cells", 980, 180, 1280, 540)
save("wall", 0, 60, 640, 200)
