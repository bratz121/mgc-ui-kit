"""
Ядро генератора: сборщик сеток, примитивы, материалы, текстуры, ассеты-экземпляры и сцена Blender.

Координаты пишутся как в three.js (x вправо, y вверх, z к зрителю) и переводятся в Blender (x, −z, y);
glTF-выгрузка переводит обратно, так что GLB ложится в живую сцену без поворотов.

Геометрия копится в сборщиках по ключу (цель, материал). Цель — «world:<коллекция>» (уникальное: зал, ограждения
нужной длины, балки линий — сливается в одну сетку на материал) или «asset:<имя>» (деталь, которая повторяется:
робот, тара, шкаф — одна сетка на материал, расставляется экземплярами; в glTF это один mesh на много узлов,
и живая сцена сводит их в InstancedMesh). Цвет детали — атрибут вершин Col (в glTF — COLOR_0).
"""

import math
import os
import time
from contextlib import contextmanager
from functools import lru_cache

import bmesh
import bpy
import numpy as np
from mathutils import Matrix

from finishes import finish_maps

HERE = os.path.dirname(os.path.abspath(__file__))
TEX = os.path.join(HERE, "tex")
os.makedirs(TEX, exist_ok=True)

T0 = time.time()


def log(*a):
    print(f"[{time.time() - T0:6.1f}s]", *a, flush=True)


# ───────────── цвет ─────────────


def srgb_to_lin(c):
    c = np.asarray(c, dtype=np.float64) / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


@lru_cache(maxsize=None)
def hexcol(h):
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    lin = srgb_to_lin([int(h[i : i + 2], 16) for i in (0, 2, 4)])
    return (float(lin[0]), float(lin[1]), float(lin[2]), 1.0)


# ───────────── сборщики ─────────────


def to_b(p):
    """three.js (x, y, z) → Blender (x, −z, y)."""
    return (p[0], -p[2], p[1])


class Builder:
    def __init__(self):
        self.v = []
        self.f = []
        self.uv = []
        self.col = []
        self.smooth = []

    def face(self, pts, uvs, color, smooth=False):
        base = len(self.v)
        self.v.extend(to_b(p) for p in pts)
        self.f.append(tuple(range(base, base + len(pts))))
        self.uv.extend(uvs)
        self.col.extend([color] * len(pts))
        self.smooth.append(smooth)


BUILDERS = {}
TARGET = ["world:statics"]


def B(mat):
    key = (TARGET[-1], mat)
    if key not in BUILDERS:
        BUILDERS[key] = Builder()
    return BUILDERS[key]


@contextmanager
def target(name):
    TARGET.append(name)
    try:
        yield
    finally:
        TARGET.pop()


class G:
    """Группа как THREE.Group: позиция и поворот вокруг вертикали (yaw) относительно родителя."""

    def __init__(self, x=0.0, y=0.0, z=0.0, yaw=0.0, parent=None):
        if parent is None:
            self.o = np.array([x, y, z], dtype=float)
            self.yaw = yaw
        else:
            self.o = parent.p(x, y, z)
            self.yaw = parent.yaw + yaw

    def p(self, x, y, z):
        c, s = math.cos(self.yaw), math.sin(self.yaw)
        return self.o + np.array([x * c + z * s, y, -x * s + z * c])

    def axes(self, yaw=0.0):
        a = self.yaw + yaw
        c, s = math.cos(a), math.sin(a)
        return np.array([c, 0, -s]), np.array([0.0, 1, 0]), np.array([s, 0, c])


WORLD = G()


def _quad(b, p0, p1, p2, p3, out, uvs, color, smooth=False):
    n = np.cross(p1 - p0, p3 - p0)
    if np.dot(n, out) < 0:
        b.face([p0, p3, p2, p1], [uvs[0], uvs[3], uvs[2], uvs[1]], color, smooth)
    else:
        b.face([p0, p1, p2, p3], uvs, color, smooth)


def obox(mat, color, c, ax, ay, az, size, uv_scale=(1.0, 1.0), skip_bottom=False):
    """Ориентированный брусок: центр c, оси ax ay az, размеры (w, h, d). UV — в метрах × uv_scale."""
    b = B(mat)
    col = hexcol(color)
    hw, hh, hd = size[0] / 2, size[1] / 2, size[2] / 2
    su, sv = uv_scale
    X, Y, Z = ax * hw, ay * hh, az * hd
    for n_vec, u_vec, v_vec, lu, lv, bottom in ((X, Z, Y, size[2], size[1], False), (Z, X, Y, size[0], size[1], False), (Y, X, Z, size[0], size[2], True)):
        for sgn in (1, -1):
            if skip_bottom and bottom and sgn < 0:
                continue
            fc = c + sgn * n_vec
            p0, p1, p2, p3 = fc - u_vec - v_vec, fc + u_vec - v_vec, fc + u_vec + v_vec, fc - u_vec + v_vec
            _quad(b, p0, p1, p2, p3, sgn * n_vec, [(0, 0), (lu * su, 0), (lu * su, lv * sv), (0, lv * sv)], col)


def box(g, mat, color, size, pos, yaw=0.0, uv_scale=(1.0, 1.0)):
    ax, ay, az = g.axes(yaw)
    obox(mat, color, g.p(*pos), ax, ay, az, size, uv_scale)


def put(g, mat, color, size, pos, yaw=0.0, uv_scale=(1.0, 1.0)):
    """Брусок, стоящий на y (y — низ)."""
    box(g, mat, color, size, (pos[0], pos[1] + size[1] / 2, pos[2]), yaw, uv_scale)


def _frame(d):
    ln = float(np.linalg.norm(d))
    ay = d / ln
    ref = np.array([0.0, 0, 1]) if abs(ay[2]) < 0.9 else np.array([1.0, 0, 0])
    ax = np.cross(ay, ref)
    ax /= np.linalg.norm(ax)
    az = np.cross(ax, ay)
    return ln, ax, ay, az


def beam(g, mat, color, a, b_, t, t2=None):
    pa, pb = g.p(*a), g.p(*b_)
    if np.linalg.norm(pb - pa) < 1e-6:
        return
    ln, ax, ay, az = _frame(pb - pa)
    obox(mat, color, (pa + pb) / 2, ax, ay, az, (t, ln, t2 or t))


def cyl_ab(mat, color, pa, pb, r0, r1=None, segs=16, caps=True):
    """Цилиндр (или конус r0→r1) между точками в мире."""
    r1 = r0 if r1 is None else r1
    b = B(mat)
    col = hexcol(color)
    ln, ax, ay, az = _frame(pb - pa)
    ring = [(math.cos(2 * math.pi * i / segs), math.sin(2 * math.pi * i / segs)) for i in range(segs)]
    circ = 2 * math.pi * max(r0, r1)
    for i in range(segs):
        c0, s0 = ring[i]
        c1, s1 = ring[(i + 1) % segs]
        q0, q1 = pa + r0 * (ax * c0 + az * s0), pa + r0 * (ax * c1 + az * s1)
        q2, q3 = pb + r1 * (ax * c1 + az * s1), pb + r1 * (ax * c0 + az * s0)
        u0, u1 = circ * i / segs, circ * (i + 1) / segs
        _quad(b, q0, q1, q2, q3, ax * (c0 + c1) + az * (s0 + s1), [(u0, 0), (u1, 0), (u1, ln), (u0, ln)], col, smooth=True)
    if caps:
        for p, r, sgn in ((pa, r0, -1), (pb, r1, 1)):
            if r <= 0:
                continue
            pts = [p + r * (ax * c + az * s) for c, s in ring]
            uvs = [(0.5 + 0.5 * c, 0.5 + 0.5 * s) for c, s in ring]
            if np.dot(np.cross(pts[1] - pts[0], pts[2] - pts[0]), sgn * ay) < 0:
                pts, uvs = pts[::-1], uvs[::-1]
            b.face(pts, uvs, col)


def cyl(g, mat, color, r, h, pos, axis="y", segs=16, r_top=None):
    """Цилиндр по центру pos; axis — ось группы (y, x или z)."""
    ax, ay, az = g.axes()
    v = {"y": ay, "x": ax, "z": az}[axis]
    c = g.p(*pos)
    cyl_ab(mat, color, c - v * h / 2, c + v * h / 2, r, r_top, segs)


def rod(g, mat, color, a, b_, r, segs=10):
    cyl_ab(mat, color, g.p(*a), g.p(*b_), r, None, segs)


def panel(g, mat, color, w, h, pos, yaw=0.0, uv_scale=(1.0, 1.0)):
    """Вертикальная плоскость w×h по центру pos (материал двусторонний)."""
    b = B(mat)
    ax, ay, _ = g.axes(yaw)
    c = g.p(*pos)
    su, sv = uv_scale
    b.face([c - ax * w / 2 - ay * h / 2, c + ax * w / 2 - ay * h / 2, c + ax * w / 2 + ay * h / 2, c - ax * w / 2 + ay * h / 2], [(0, 0), (w * su, 0), (w * su, h * sv), (0, h * sv)], hexcol(color))


def flat(g, mat, color, w, d, pos, yaw=0.0, uv_scale=(1.0, 1.0)):
    """Горизонтальная плоскость лицом вверх."""
    b = B(mat)
    ax, ay, az = g.axes(yaw)
    c = g.p(*pos)
    su, sv = uv_scale
    _quad(b, c - ax * w / 2 - az * d / 2, c + ax * w / 2 - az * d / 2, c + ax * w / 2 + az * d / 2, c - ax * w / 2 + az * d / 2, ay, [(0, 0), (w * su, 0), (w * su, d * sv), (0, d * sv)], hexcol(color))


# ───────────── матрицы (three.js) ─────────────


def T(x, y, z):
    m = np.eye(4)
    m[:3, 3] = (x, y, z)
    return m


def Ry(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, 0, s, 0], [0, 1, 0, 0], [-s, 0, c, 0], [0, 0, 0, 1.0]])


def Rz(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, -s, 0, 0], [s, c, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1.0]])


def S(x, y=None, z=None):
    return np.diag([x, x if y is None else y, x if z is None else z, 1.0])


CB = np.array([[1, 0, 0, 0], [0, 0, -1, 0], [0, 1, 0, 0], [0, 0, 0, 1.0]])


def to_bm(m):
    return Matrix((CB @ m @ CB.T).tolist())


# ───────────── текстуры ─────────────


def save_png(name, rgba, colorspace="sRGB"):
    h, w = rgba.shape[:2]
    path = os.path.join(TEX, name)
    img = bpy.data.images.new(name, w, h, alpha=True)
    img.colorspace_settings.name = colorspace
    img.pixels.foreach_set(np.ascontiguousarray(rgba[::-1].astype(np.float32)).ravel())
    img.filepath_raw = path
    img.file_format = "PNG"
    img.save()
    # после сохранения картинка читается из файла — теперь цветовое пространство можно менять
    img.source = "FILE"
    img.colorspace_settings.name = colorspace
    img.reload()
    return img


TEXS = {}


def make_textures():
    # сетка: проволока ~5 см на квадрате 1×1 м (UV в метрах); белая — цвет даёт атрибут вершин
    n = 256
    a = np.zeros((n, n), np.float32)
    step = n // 20
    for i in range(0, n, step):
        a[:, i : i + 2] = 1
        a[i : i + 2, :] = 1
    rgba = np.ones((n, n, 4), np.float32)
    rgba[..., 3] = a
    TEXS["wire"] = save_png("wire.png", rgba)
    # «зебра»: полосы 45° на квадрате 0,5 м (sRGB: GLB-загрузчик читает цветовые текстуры как sRGB)
    n = 128
    yy, xx = np.mgrid[0:n, 0:n]
    stripe = ((xx + yy) // (n // 4)) % 2 == 0
    rgba = np.ones((n, n, 4), np.float32)
    rgba[stripe] = [0.96, 0.76, 0.0, 1]
    rgba[~stripe] = [0.08, 0.08, 0.08, 1]
    TEXS["hazard"] = save_png("hazard.png", rgba)
    # стеновая сэндвич-панель: замки через 1 м, лёгкая волна
    n = 256
    x = np.arange(n)
    prof = np.where((x % (n // 1)) < 3, 0.7, 0.93 + 0.05 * np.sin(x / n * 2 * math.pi * 8))
    rgba = np.ones((n, n, 4), np.float32)
    rgba[..., :3] = prof[None, :, None]
    TEXS["clad"] = save_png("clad.png", rgba)
    # ворота: ламели через 50 см
    rgba = np.ones((n, n, 4), np.float32)
    y = np.arange(n)
    lam = np.where((y % (n // 2)) < 8, 0.7, np.where((y % (n // 2)) < 14, 0.96, 0.88))
    rgba[..., :3] = lam[:, None, None]
    TEXS["door"] = save_png("door.png", rgba)
    # решётка вентиляции / жалюзи шкафов
    rgba = np.ones((64, 64, 4), np.float32)
    rgba[(np.arange(64) % 8) < 3, :, :3] = 0.25
    TEXS["grill"] = save_png("grill.png", rgba)
    TEXS.update(finish_maps(save_png))


# ───────────── материалы ─────────────

MATS = {}


def principled(m):
    if m.node_tree is None:
        m.use_nodes = True
    return next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")


def material(name, rough=0.5, metal=0.0, tex=None, alpha_tex=False, emission=None, opacity=1.0,
             vcol=True, coat=0.0, coat_rough=.15, finish=None):
    m = bpy.data.materials.new(name)
    bsdf = principled(m)
    nt = m.node_tree
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if coat:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = coat_rough
    if finish is not None:
        image = nt.nodes.new("ShaderNodeTexImage")
        image.image = TEXS[finish]
        channels = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(image.outputs["Color"], channels.inputs["Color"])
        nt.links.new(channels.outputs["Green"], bsdf.inputs["Roughness"])
        nt.links.new(channels.outputs["Blue"], bsdf.inputs["Metallic"])
    color_out = None
    if vcol:
        attr = nt.nodes.new("ShaderNodeVertexColor")
        attr.layer_name = "Col"
        color_out = attr.outputs["Color"]
    if tex is not None:
        ti = nt.nodes.new("ShaderNodeTexImage")
        ti.image = TEXS[tex]
        if color_out is not None:
            mul = nt.nodes.new("ShaderNodeMix")
            mul.data_type = "RGBA"
            mul.blend_type = "MULTIPLY"
            mul.inputs["Factor"].default_value = 1.0
            nt.links.new(ti.outputs["Color"], mul.inputs["A"])
            nt.links.new(color_out, mul.inputs["B"])
            color_out = mul.outputs["Result"]
        else:
            color_out = ti.outputs["Color"]
        if alpha_tex:
            nt.links.new(ti.outputs["Alpha"], bsdf.inputs["Alpha"])
            m.surface_render_method = "DITHERED"
            m.use_backface_culling = False
    if color_out is not None:
        nt.links.new(color_out, bsdf.inputs["Base Color"])
    if emission is not None:
        bsdf.inputs["Base Color"].default_value = (*emission[:3], 1)
        bsdf.inputs["Emission Color"].default_value = (*emission[:3], 1)
        bsdf.inputs["Emission Strength"].default_value = emission[3]
    if opacity < 1:
        bsdf.inputs["Alpha"].default_value = opacity
        m.surface_render_method = "BLENDED"
        m.use_backface_culling = False
    MATS[name] = m
    return m


def make_materials():
    material("M_paint", tex="powder_tone", coat=.12, coat_rough=.26, finish="powder_paint")
    material("M_robot_paint", tex="enamel_tone", coat=.21, coat_rough=.23, finish="robot_enamel")
    material("M_metal", tex="zinc_tone", finish="galvanized_steel")
    material("M_sheet", finish="stamped_steel")
    material("M_rail", finish="rail_running_face")
    material("M_dark", rough=0.6)  # тёмная сталь, станины, плиты
    material("M_matte", rough=0.85)  # дерево, картон, бетон
    material("M_rubber", rough=0.9)  # кабели, шины
    material("M_plastic", rough=0.45)  # белые ящики, кожухи
    material("M_worker_jacket", rough=0.88)
    material("M_worker_vest", rough=0.74)
    material("M_worker_skin", rough=0.78)
    material("M_worker_helmet", rough=0.41, coat=0.13)
    material("M_wire", rough=0.5, tex="wire", alpha_tex=True)
    material("M_curtain", rough=0.3, opacity=0.78)
    material("M_hazard", rough=0.45, tex="hazard")
    material("M_clad", rough=0.55, tex="clad")
    material("M_door", rough=0.5, tex="door")
    material("M_grill", rough=0.5, tex="grill")
    material("M_glow_lamp", emission=(1.0, 0.97, 0.92, 18.0), vcol=False)
    material("M_glow_window", emission=(0.62, 0.72, 0.82, 1.4), vcol=False)
    material("M_glow_green", emission=(0.2, 0.9, 0.35, 6.0), vcol=False)
    material("M_glow_amber", emission=(1.0, 0.6, 0.08, 6.0), vcol=False)
    material("M_glow_blue", emission=(0.25, 0.6, 1.0, 5.0), vcol=False)
    material("M_glow_screen", emission=(0.35, 0.7, 1.0, 2.0), vcol=False)


NO_BEVEL = {"M_wire", "M_curtain", "M_glow_lamp", "M_glow_window", "M_glow_green", "M_glow_amber", "M_glow_blue", "M_glow_screen"}

# ───────────── ассеты и экземпляры ─────────────

ASSETS = {}  # имя → {"bevel": ширина фаски, "kit": шаблон живой сцены}
PLACEMENTS = []  # (ассет, матрица three.js, коллекция)


def define(name, fn, bevel=0.01, kit=False):
    """Ассет: fn строит деталь в локальных координатах (низ — y = 0, перед — +x или +z)."""
    if name in ASSETS:
        return name
    ASSETS[name] = {"bevel": bevel, "kit": kit}
    with target("asset:" + name):
        fn(WORLD)
    return name


def place(name, x, y=0.0, z=0.0, yaw=0.0, coll="statics", scale=None, m=None):
    mt = m if m is not None else T(x, y, z) @ Ry(yaw) @ (S(*scale) if scale else np.eye(4))
    PLACEMENTS.append((name, mt, coll))


# ───────────── сцена Blender ─────────────


def _mesh(name, b):
    me = bpy.data.meshes.new(name)
    me.from_pydata(b.v, [], b.f)
    uv = me.uv_layers.new(name="UVMap")
    uv.data.foreach_set("uv", np.array(b.uv, np.float32).ravel())
    ca = me.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
    ca.data.foreach_set("color", np.array(b.col, np.float32).ravel())
    me.color_attributes.active_color = ca
    me.color_attributes.render_color_index = 0
    me.polygons.foreach_set("use_smooth", np.array(b.smooth, bool))
    me.validate(clean_customdata=False)
    return me


def _bevel(me, width, smooth_all=True):
    """Сварка совпадающих вершин и фаска по острым рёбрам: блик на кромках — главное, что отличает модель от «кубиков»."""
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new("_bevel", me)
    bpy.context.scene.collection.objects.link(ob)
    mod = ob.modifiers.new("bevel", "BEVEL")
    mod.width = width
    # один сегмент: блик на кромке тот же, треугольников вдвое меньше (кадр в браузере упирается в вершины, не в пиксели)
    mod.segments = 1
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(40)
    mod.use_clamp_overlap = True
    mod.harden_normals = False
    dg = bpy.context.evaluated_depsgraph_get()
    out = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    bpy.data.objects.remove(ob)
    out.name = me.name
    bpy.data.meshes.remove(me)
    if hasattr(out, "set_sharp_from_angle"):
        if smooth_all:
            out.shade_smooth()
        out.set_sharp_from_angle(angle=math.radians(35))
    return out


def realize():
    scene = bpy.context.scene
    colls = {}
    for name in ("statics", "front", "roof", "kit", "preview"):
        c = bpy.data.collections.new(name)
        scene.collection.children.link(c)
        colls[name] = c
    # уникальное — одной сеткой на материал
    tris = 0
    for (tgt, mname), b in sorted(BUILDERS.items()):
        if not b.f or not tgt.startswith("world:"):
            continue
        cname = tgt.split(":")[1]
        me = _mesh(f"SM_{cname}_{mname[2:]}", b)
        me.materials.append(MATS[mname])
        ob = bpy.data.objects.new(me.name, me)
        colls[cname].objects.link(ob)
        tris += sum(len(f) - 2 for f in b.f)
    # ассеты — сетка на материал, с фаской
    meshes = {}
    for (tgt, mname), b in sorted(BUILDERS.items()):
        if not b.f or not tgt.startswith("asset:"):
            continue
        aname = tgt.split(":")[1]
        me = _mesh(f"A_{aname}_{mname[2:]}", b)
        bw = ASSETS[aname]["bevel"]
        if bw and mname not in NO_BEVEL:
            me = _bevel(me, bw, smooth_all=mname != "M_sheet")
        me.materials.append(MATS[mname])
        meshes.setdefault(aname, []).append(me)
    # шаблоны живой сцены: узел kit → kit_<ассет> → сетки в локальных координатах
    kit_root = bpy.data.objects.new("kit", None)
    colls["kit"].objects.link(kit_root)
    for aname, info in ASSETS.items():
        if not info["kit"]:
            continue
        holder = bpy.data.objects.new("kit_" + aname, None)
        colls["kit"].objects.link(holder)
        holder.parent = kit_root
        for me in meshes.get(aname, []):
            ob = bpy.data.objects.new(me.name, me)
            colls["kit"].objects.link(ob)
            ob.parent = holder
    # экземпляры
    inst = 0
    for aname, mt, cname in PLACEMENTS:
        mb = to_bm(mt)
        for me in meshes.get(aname, []):
            ob = bpy.data.objects.new(aname, me)
            ob.matrix_world = mb
            colls[cname].objects.link(ob)
            if cname != "preview":
                tris += len(me.loop_triangles) if me.loop_triangles else 0
            inst += 1
    for me_list in meshes.values():
        for me in me_list:
            me.calc_loop_triangles()
    atris = sum(len(me.loop_triangles) for ml in meshes.values() for me in ml)
    log(f"ассеты: {len(meshes)} ({atris:,} треуг.), экземпляров: {len(PLACEMENTS)} ({inst} узлов), уникальное: {tris:,} треуг.".replace(",", " "))
    return colls
