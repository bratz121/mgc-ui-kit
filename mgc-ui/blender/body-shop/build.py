"""
Цех «Системы кузова» в Blender — весь цех моделируется здесь: зал, линии сварки (хребты, клетки, кондукторы,
ширмы), ячейки, роботы, тара, шкафы. План — layout.json (те же координаты, что у живой сцены src/showcase/body3d).

Запуск (Blender 5.3, без интерфейса):
  blender -b --factory-startup --python-exit-code 1 -P blender/body-shop/build.py -- [флаги]
Флаги:
  --render PATH     кадр Cycles с ракурса референса (PNG)
  --preview PATH    быстрый кадр EEVEE с того же ракурса
  --close PATH      крупный план линии 2 (Cycles) — проверить детали
  --plan PATH       ракурс схемы расстановки (Cycles)
  --bake            запечь свет пола → public/3d/body/floor_light.jpg
  --export          выгрузить public/3d/body/shop.glb
  --vertex-ao       запечь затенение в цвет вершин при экспорте
  --save PATH       сохранить .blend
  --samples N       сэмплы Cycles (кадр и запекание)
  --res WxH         размер кадра

Модули: core — сборка сеток, материалы, ассеты; assets — модели (робот по суставам, тара, шкафы, колонны);
shop — расстановка по плану; stage — пол, свет, камера, рендер, запекание, выгрузка.
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

import core  # noqa: E402
import shop  # noqa: E402
import stage  # noqa: E402


def arg(name, default=None, flag=False):
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    if name not in argv:
        return default
    return True if flag else argv[argv.index(name) + 1]


SAMPLES = int(arg("--samples", 128))
RES = [int(v) for v in arg("--res", "1280x720").split("x")]


def camera_close():
    cam = bpy.data.cameras.new("CAM_close")
    cam.lens = 35
    ob = bpy.data.objects.new("CAM_close", cam)
    bpy.context.scene.collection.objects.link(ob)
    eye = Vector(core.to_b((6.0, 14.0, 4.0)))
    tgt = Vector(core.to_b((-6.0, 0.5, -8.0)))
    ob.location = eye
    ob.rotation_euler = (tgt - eye).to_track_quat("-Z", "Y").to_euler()
    return ob


def camera_plan():
    """Ракурс схемы расстановки: высоко спереди, почти сверху, узкий угол — весь зал в кадре."""
    cam = bpy.data.cameras.new("CAM_plan")
    cam.lens_unit = "FOV"
    cam.sensor_fit = "VERTICAL"
    import math

    cam.angle_y = math.radians(30)
    ob = bpy.data.objects.new("CAM_plan", cam)
    bpy.context.scene.collection.objects.link(ob)
    eye = Vector(core.to_b((0.0, 150.0, 92.0)))
    tgt = Vector(core.to_b((0.0, 0.0, -2.0)))
    ob.location = eye
    ob.rotation_euler = (tgt - eye).to_track_quat("-Z", "Y").to_euler()
    return ob


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    core.make_textures()
    core.make_materials()
    shop.build()
    core.realize()
    floor = stage.make_floor()
    stage.lights()
    stage.camera_ref()
    if arg("--preview"):
        stage.render(os.path.abspath(arg("--preview")), "BLENDER_EEVEE", SAMPLES, RES)
    if arg("--render"):
        stage.render(os.path.abspath(arg("--render")), "CYCLES", SAMPLES, RES)
    if arg("--plan"):
        stage.render(os.path.abspath(arg("--plan")), "CYCLES", SAMPLES, RES, camera_plan())
    if arg("--close"):
        stage.render(os.path.abspath(arg("--close")), "CYCLES", SAMPLES, RES, camera_close())
    if arg("--bake", flag=True):
        stage.bake_floor(floor, max(16, SAMPLES // 2))
    if arg("--export", flag=True):
        if arg("--vertex-ao", flag=True):
            stage.bake_vertex_ao()
        stage.export_glb()
    if arg("--save"):
        # Шаблоны в начале координат нужны при экспорте. В файле Blender видны их экземпляры в цехе.
        bpy.data.collections["kit"].hide_viewport = True
        stage.hide(["kit"])
        bpy.ops.file.pack_all()
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(arg("--save")))
    core.log("готово")


main()
