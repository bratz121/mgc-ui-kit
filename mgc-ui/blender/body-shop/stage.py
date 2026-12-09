"""
Постановка: пол с разметкой (для кадра и запекания), свет, камера референса, рендер, запекание света пола, выгрузка GLB.
"""

import math
import os

import bpy
import numpy as np
from mathutils import Vector

from core import HERE, log, principled, save_png, srgb_to_lin, to_b
from shop import CELLS, HALL, LAY, LINES, SPOTS

ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
PUBLIC = os.path.join(ROOT, "public", "3d", "body")

# ───────────── пол ─────────────

FLOOR_PX = 24  # пикселей на метр
FLOOR_BASE = np.array([0.105, 0.108, 0.114])  # линейный: тёмно-серый полированный бетон, как на референсе


def floor_albedo():
    x0, x1, z0, z1 = HALL["x0"], HALL["x1"], HALL["z0"], HALL["z1"]
    W, D = int((x1 - x0) * FLOOR_PX), int((z1 - z0) * FLOOR_PX)
    rng = np.random.default_rng(7)
    base = FLOOR_BASE
    lo = rng.random((D // 48 + 2, W // 48 + 2))
    yi = np.linspace(0, lo.shape[0] - 1.001, D)
    xi = np.linspace(0, lo.shape[1] - 1.001, W)
    y0, x0i = yi.astype(int), xi.astype(int)
    fy, fx = (yi - y0)[:, None], (xi - x0i)[None, :]
    n = lo[y0][:, x0i] * (1 - fy) * (1 - fx) + lo[y0 + 1][:, x0i] * fy * (1 - fx) + lo[y0][:, x0i + 1] * (1 - fy) * fx + lo[y0 + 1][:, x0i + 1] * fy * fx
    img = np.ones((D, W, 3), np.float32) * base * (0.88 + 0.24 * n[..., None])
    img *= 0.96 + 0.08 * rng.random((D, W, 1))

    def X(x):
        return int(round((x - HALL["x0"]) * FLOOR_PX))

    def Z(z):
        return int(round((z - HALL["z0"]) * FLOOR_PX))

    def hline(xa, xb, z, w, col, dash=None):
        hw = max(1, int(w * FLOOR_PX / 2))
        za, zb = Z(z) - hw, Z(z) + hw
        xa, xb = X(min(xa, xb)), X(max(xa, xb))
        if dash:
            on, off = int(dash[0] * FLOOR_PX), int(dash[1] * FLOOR_PX)
            for s in range(xa, xb, on + off):
                img[max(0, za) : zb, s : min(s + on, xb)] = col
        else:
            img[max(0, za) : zb, xa:xb] = col

    def vline(x, za, zb, w, col, dash=None):
        hw = max(1, int(w * FLOOR_PX / 2))
        xa, xb = X(x) - hw, X(x) + hw
        za, zb = Z(min(za, zb)), Z(max(za, zb))
        if dash:
            on, off = int(dash[0] * FLOOR_PX), int(dash[1] * FLOOR_PX)
            for s in range(za, zb, on + off):
                img[s : min(s + on, zb), max(0, xa) : xb] = col
        else:
            img[za:zb, max(0, xa) : xb] = col

    def rect(xa, za, xb, zb, w, col, dash=None):
        hline(xa, xb, za, w, col, dash)
        hline(xa, xb, zb, w, col, dash)
        vline(xa, za, zb, w, col, dash)
        vline(xb, za, zb, w, col, dash)

    seam = base * 0.72
    for xs in range(HALL["x0"], HALL["x1"] + 1, 6):
        vline(xs, HALL["z0"], HALL["z1"], 0.03, seam)
    for zs_ in range(HALL["z0"], HALL["z1"] + 1, 6):
        hline(HALL["x0"], HALL["x1"], zs_, 0.03, seam)
    YEL = srgb_to_lin(np.array([226, 168, 12.0]))
    WHT = srgb_to_lin(np.array([214, 217, 220.0]))
    for zn in LAY["ZONES"]:
        col = YEL if zn["color"] == "yellow" else WHT
        rect(zn["x0"], zn["z0"], zn["x1"], zn["z1"], 0.14 if zn["color"] == "yellow" else 0.1, col, (1.2, 0.6) if zn.get("dash") else None)
    for grp in SPOTS.values():
        for r in grp:
            rect(r["x"] - r["w"] / 2 + 0.1, r["z"] - r["d"] / 2 + 0.1, r["x"] + r["w"] / 2 - 0.1, r["z"] + r["d"] / 2 - 0.1, 0.08, WHT)
    lane = LAY["LANE"]
    for z in (lane["z"][0] - 0.8, lane["z"][1] + 0.8):
        hline(-57, 57, z, 0.12, YEL)
    hline(-57, 57, 30.2, 0.1, WHT, (0.9, 0.6))
    rgba = np.ones((D, W, 4), np.float32)
    rgba[..., :3] = np.where(img <= 0.0031308, img * 12.92, 1.055 * np.power(np.clip(img, 0, 1), 1 / 2.4) - 0.055)
    im = save_png("floor_albedo.png", rgba)
    log("пол:", f"{W}×{D}")
    return im


def make_floor():
    x0, x1, z0, z1 = HALL["x0"], HALL["x1"], HALL["z0"], HALL["z1"]
    me = bpy.data.meshes.new("SM_floor")
    vs = [to_b((x0, 0, z1)), to_b((x1, 0, z1)), to_b((x1, 0, z0)), to_b((x0, 0, z0))]
    me.from_pydata(vs, [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name="UVMap")
    uv.data.foreach_set("uv", [0, 0, 1, 0, 1, 1, 0, 1])
    ob = bpy.data.objects.new("SM_floor", me)
    coll = bpy.data.collections.new("bake")
    bpy.context.scene.collection.children.link(coll)
    coll.objects.link(ob)
    m = bpy.data.materials.new("M_floor")
    bsdf = principled(m)
    nt = m.node_tree
    ti = nt.nodes.new("ShaderNodeTexImage")
    ti.image = floor_albedo()
    nt.links.new(ti.outputs["Color"], bsdf.inputs["Base Color"])
    # полированный бетон: глянец с «пятнами», блики ламп расплываются
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 0.3
    ramp = nt.nodes.new("ShaderNodeMapRange")
    ramp.inputs["To Min"].default_value = 0.2
    ramp.inputs["To Max"].default_value = 0.42
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Value"])
    nt.links.new(ramp.outputs["Result"], bsdf.inputs["Roughness"])
    me.materials.append(m)
    return ob


# ───────────── свет и камера ─────────────


def lights():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("W_shop")
    scene.world = world
    if world.node_tree is None:
        world.use_nodes = True
    nt = world.node_tree
    bg = next(n for n in nt.nodes if n.type == "BACKGROUND")
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.join(PUBLIC, "warehouse.hdr"))
    nt.links.new(env.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 0.22
    coll = bpy.data.collections.new("lights")
    scene.collection.children.link(coll)
    h = HALL["h"]

    def area(name, x, y, z, size, power, color=(1.0, 0.96, 0.9), shape="DISK"):
        la = bpy.data.lights.new(name, "AREA")
        la.shape = shape
        la.size = size
        la.energy = power
        la.color = color
        ob = bpy.data.objects.new(name, la)
        ob.location = to_b((x, y, z))
        coll.objects.link(ob)
        return ob

    # подвесные светильники: яркие пятна и блики в полу (как на референсе)
    xs = [L["robotX"] for L in LINES] + [CELLS["x"]]
    for xx in xs:
        z = -26
        while z <= 18:
            area("L_bay", xx, h - 1.34, z, 2.2, 430)
            z += 7
    # общий мягкий свет зала
    for xx in (-50, -27, -5, 17, 39, 55):
        for z in (-26, -12, 2, 16, 28):
            ob = area("L_fill", xx, h + 0.5, z, 4.0, 260, (0.95, 0.97, 1.0), "SQUARE")
            ob.visible_glossy = False
            ob.data.specular_factor = 0.0
    x = HALL["x0"] + 5
    while x < HALL["x1"]:
        area("L_wall", x, h - 2.1, HALL["z0"] + 1.1, 1.0, 160, shape="RECTANGLE").data.size_y = 0.4
        x += 10


def camera_ref(name="CAM_ref"):
    """Ракурс референса = «Общий вид» живой сцены (scene.ts, BODY_VIEWS): сверху спереди по центру, верх дальней стены — по верхней кромке кадра."""
    cam = bpy.data.cameras.new(name)
    cam.lens_unit = "FOV"
    cam.sensor_fit = "VERTICAL"
    cam.angle_y = math.radians(42)
    cam.clip_start = 1
    cam.clip_end = 600
    ob = bpy.data.objects.new(name, cam)
    bpy.context.scene.collection.objects.link(ob)
    eye = Vector(to_b((0.0, 57.0, 50.0)))
    tgt = Vector(to_b((0.0, 0.0, -1.5)))
    ob.location = eye
    ob.rotation_euler = (tgt - eye).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = ob
    return ob


def setup_render(engine, samples, res):
    scene = bpy.context.scene
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = 0.0
    if engine == "CYCLES":
        scene.render.engine = "CYCLES"
        cy = scene.cycles
        cy.samples = samples
        cy.use_adaptive_sampling = True
        cy.use_denoising = True
        cy.max_bounces = 6
        cy.diffuse_bounces = 3
        cy.glossy_bounces = 3
        cy.transparent_max_bounces = 16
        try:
            prefs = bpy.context.preferences.addons["cycles"].preferences
            for t in ("ONEAPI", "OPTIX", "CUDA", "HIP"):
                try:
                    prefs.compute_device_type = t
                    prefs.get_devices()
                    if any(d.type == t for d in prefs.devices):
                        for d in prefs.devices:
                            d.use = d.type == t
                        cy.device = "GPU"
                        log("Cycles: GPU", t)
                        break
                except TypeError:
                    continue
        except Exception as e:  # noqa: BLE001
            log("Cycles: CPU", e)
    else:
        scene.render.engine = "BLENDER_EEVEE"
        scene.eevee.taa_render_samples = 32
        scene.eevee.use_raytracing = True


def hide(names, hidden=True):
    for n in names:
        c = bpy.data.collections.get(n)
        if c:
            c.hide_render = hidden


def render(path, engine, samples, res, camera=None):
    setup_render(engine, samples, res)
    hide(["front", "roof", "kit"])
    if camera:
        bpy.context.scene.camera = camera
    bpy.context.scene.render.filepath = path
    bpy.context.scene.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True)
    log("кадр:", path)


# ───────────── запекание света пола ─────────────

BAKE_RES = (3072, 1792)


def bake_floor(floor, samples):
    """Освещённость пола (прямой + отражённый свет, без цвета пола) → floor_light.jpg.
    В JPEG — освещённость относительно открытого пола, делённая на 2: 0,5 — как на свободном месте, темнее — тень от
    оборудования, светлее — пятно под лампой. Живая сцена умножает на неё цвет пола."""
    scene = bpy.context.scene
    setup_render("CYCLES", samples, (640, 360))
    scene.cycles.use_denoising = False
    hide(["front", "roof", "preview", "kit"])
    img = bpy.data.images.new("floor_light", *BAKE_RES, alpha=False, float_buffer=True)
    img.colorspace_settings.name = "Non-Color"
    m = floor.data.materials[0]
    node = m.node_tree.nodes.new("ShaderNodeTexImage")
    node.image = img
    m.node_tree.nodes.active = node
    for ob in bpy.context.view_layer.objects:
        ob.select_set(False)
    floor.select_set(True)
    bpy.context.view_layer.objects.active = floor
    bake = scene.render.bake
    bake.use_pass_direct = True
    bake.use_pass_indirect = True
    bake.use_pass_color = False
    bake.margin = 4
    log(f"запекание {BAKE_RES[0]}×{BAKE_RES[1]}, {scene.cycles.samples} сэмплов…")
    with bpy.context.temp_override(object=floor, active_object=floor, selected_objects=[floor], selected_editable_objects=[floor]):
        res = bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, use_clear=True, target="IMAGE_TEXTURES")
    log("запекание:", res)
    px = np.empty(BAKE_RES[0] * BAKE_RES[1] * 4, np.float32)
    img.pixels.foreach_get(px)
    lum = px.reshape(BAKE_RES[1], BAKE_RES[0], 4)[..., :3] @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    for _ in range(2):
        k = np.pad(lum, 2, mode="edge")
        lum = sum(k[2 + dy : 2 + dy + lum.shape[0], 2 + dx : 2 + dx + lum.shape[1]] for dy in range(-2, 3) for dx in range(-2, 3)) / 25
    ref = float(np.percentile(lum, 70))
    rel = np.clip(lum / ref / 2, 0, 1)
    log(f"освещённость: опорная {ref:.3f}, мин {rel.min() * 2:.2f}, сред {rel.mean() * 2:.2f}, макс {rel.max() * 2:.2f}")
    out = bpy.data.images.new("floor_light_out", *BAKE_RES, alpha=False)
    out.colorspace_settings.name = "Non-Color"
    rgba = np.ones((BAKE_RES[1], BAKE_RES[0], 4), np.float32)
    rgba[..., 0] = rgba[..., 1] = rgba[..., 2] = rel
    out.pixels.foreach_set(rgba.ravel())
    path = os.path.join(PUBLIC, "floor_light.jpg")
    out.filepath_raw = path
    out.file_format = "JPEG"
    try:
        out.save(quality=92)
    except TypeError:
        out.save()
    log("свет пола:", path, os.path.getsize(path) // 1024, "КБ")
    hide(["preview"], False)


# ───────────── затенение в цвет вершин ─────────────

AO_SKIP = ("wire", "curtain", "glow")


def _ao_targets(meshes):
    return [m for m in meshes if not any(k in m.name for k in AO_SKIP) and len(m.vertices)]


def _bake_ao(objs, samples):
    """Cycles AO → атрибут вершин AO у каждого объекта (по углам граней)."""
    for ob in objs:
        me = ob.data
        if "AO" not in me.color_attributes:
            me.color_attributes.new("AO", "BYTE_COLOR", "CORNER")
        me.color_attributes.active_color = me.color_attributes["AO"]
    for ob in bpy.context.view_layer.objects:
        ob.select_set(False)
    for ob in objs:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    with bpy.context.temp_override(object=objs[0], active_object=objs[0], selected_objects=objs, selected_editable_objects=objs):
        return bpy.ops.object.bake(type="AO", target="VERTEX_COLORS", use_clear=True)


def _fold_ao(me, floor=0.28):
    """Col *= floor + (1 − floor) · AO; атрибут AO убирается, активным снова становится Col."""
    n = len(me.loops)
    col = np.empty(n * 4, np.float32)
    ao = np.empty(n * 4, np.float32)
    me.color_attributes["Col"].data.foreach_get("color", col)
    me.color_attributes["AO"].data.foreach_get("color", ao)
    col = col.reshape(n, 4)
    k = floor + (1 - floor) * ao.reshape(n, 4)[:, :1]
    col[:, :3] *= k
    me.color_attributes["Col"].data.foreach_set("color", col.ravel())
    me.color_attributes.remove(me.color_attributes["AO"])
    me.color_attributes.active_color = me.color_attributes["Col"]
    me.color_attributes.render_color_index = 0


def bake_vertex_ao(samples=64):
    """Затенение (AO) из Cycles — в цвет вершин модели: в браузере углы, стыки и низ оборудования темнеют без экранного
    AO и теней, поэтому цех и на слабых видеокартах выглядит как кадр Blender.
    Неподвижное (стены, ограждения, хребты) — на своём месте в цехе, с соседями и полом; ассеты (робот, тара, шкафы) —
    поодиночке вдали от цеха, на своей плите пола (у звеньев робота — без пола): их сетки общие для всех экземпляров."""
    scene = bpy.context.scene
    setup_render("CYCLES", samples, (64, 64))
    scene.cycles.use_denoising = False
    scene.world.light_settings.distance = 0.7
    hide(["front", "roof", "preview", "kit"])
    world = [ob for c in ("statics",) for ob in bpy.data.collections[c].objects if ob.type == "MESH" and ob.name.startswith("SM_")]
    world = [ob for ob in world if ob.data in _ao_targets([ob.data])]
    log(f"AO: неподвижное — {len(world)} сеток…")
    log("AO:", _bake_ao(world, samples))
    for ob in world:
        _fold_ao(ob.data)
    hide(["front", "roof"], False)
    # ассеты — по одному, далеко от цеха
    coll = bpy.data.collections.new("ao_tmp")
    scene.collection.children.link(coll)
    plane_me = bpy.data.meshes.new("ao_plane")
    plane_me.from_pydata([(-6, -6, 0), (6, -6, 0), (6, 6, 0), (-6, 6, 0)], [], [(0, 1, 2, 3)])
    plane = bpy.data.objects.new("ao_plane", plane_me)
    coll.objects.link(plane)
    groups = {}
    for me in _ao_targets([m for m in bpy.data.meshes if m.name.startswith("A_")]):
        groups.setdefault(me.name.rsplit("_", 1)[0], []).append(me)
    for i, (aname, mes) in enumerate(sorted(groups.items())):
        off = (5000 + (i % 8) * 40, 5000 + (i // 8) * 40, 0)
        objs = []
        # и неосвещаемые сетки ассета (стёкла, лампы) — как заслонки
        for me in [m for m in bpy.data.meshes if m.name.rsplit("_", 1)[0] == aname]:
            ob = bpy.data.objects.new("ao_" + me.name, me)
            ob.location = off
            coll.objects.link(ob)
            if me in mes:
                objs.append(ob)
        plane.location = off if not aname.startswith("A_robot_j") else (0, 0, -9999)
        if objs:
            _bake_ao(objs, samples)
        for ob in list(coll.objects):
            if ob is not plane:
                bpy.data.objects.remove(ob)
    for mes in groups.values():
        for me in mes:
            _fold_ao(me)
    bpy.data.objects.remove(plane)
    bpy.data.collections.remove(coll)
    hide(["preview", "kit"], False)
    log(f"AO: ассеты — {len(groups)}")


# ───────────── выгрузка GLB ─────────────


def export_glb():
    """statics, front, roof, kit → shop.glb: четыре корневых узла с этими именами; цвета — COLOR_0.
    kit — шаблоны роботов, штамповки и шасси AGV; живая сцена клонирует их."""
    keep = ("statics", "front", "roof")
    for cname in keep:
        empty = bpy.data.objects.new(cname, None)
        bpy.data.collections[cname].objects.link(empty)
        for ob in list(bpy.data.collections[cname].objects):
            if ob is not empty:
                ob.parent = empty
    for ob in bpy.context.view_layer.objects:
        ob.select_set(False)
    for cname in keep + ("kit",):
        for ob in bpy.data.collections[cname].objects:
            ob.select_set(True)
    path = os.path.join(PUBLIC, "shop.glb")
    props = bpy.ops.export_scene.gltf.get_rna_type().properties
    kw = dict(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
        export_extras=False,
        export_image_format="AUTO",
    )
    if "export_vertex_color" in props:
        kw["export_vertex_color"] = "ACTIVE"
    if "export_all_vertex_colors" in props:
        kw["export_all_vertex_colors"] = False
    if "export_draco_mesh_compression_enable" in props:
        kw["export_draco_mesh_compression_enable"] = False
    res = bpy.ops.export_scene.gltf(**kw)
    log("GLB:", res, path, os.path.getsize(path) // 1024, "КБ")
