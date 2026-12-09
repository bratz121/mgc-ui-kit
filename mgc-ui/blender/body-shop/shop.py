"""
Сборка цеха по layout.json (тот же план, что у живой сцены): зал, три линии сварки, ячейки, тара, мелочи.
Роботы и детали на кондукторах ставятся в коллекцию preview (только для кадра Blender): в живой сцене они подвижные
и собираются из шаблонов kit_*.
"""

import json
import math
import os

import numpy as np

import assets as A
from assets import BLUE, YELLOW
from core import HERE, WORLD, G, T, Ry, Rz, S, beam, box, cyl, flat, panel, place, put, target
from railway import build_rail_hardware, define_rail_assets, preview_carriage
from wall_services import BAY, define_wall_services

LAY = json.load(open(os.path.join(HERE, "layout.json"), encoding="utf-8"))
HALL = LAY["HALL"]
LINES = LAY["LINES"]
CELLS = LAY["CELLS"]
SPOTS = LAY["SPOTS"]

GREEN = "#2f7a4a"
CELL_RED = "#d8453b"
SPINE = "#727b85"


def fract(x):
    return x - math.floor(x)


def hash1(n):
    """Как hash() в shop.ts: одинаковые места — одинаковая тара в кадре Blender и в живой сцене."""
    return fract(math.sin(n * 91.7 + 3.1) * 43758.5453)


def min_gap(zs):
    return min(b - a for a, b in zip(zs, zs[1:]))


# ───────────── роботы и детали (preview) ─────────────

ARM = {"j1": (0, 0.62, 0), "j2": (0.16, 0.56, 0), "j3": (0, 1.24, 0), "j5": (1.22, 0.1, 0)}


def robot(x, z, face, scale=1.0, yaw=0.0, a=0.6, e=0.1, detailed=False, base_y=0):
    """Робот в позе (как pose() в shop.ts): j1.rotation.y = yaw, j2.rotation.z = −a, j3.rotation.z = e, j5 = a − e − 0.15."""
    mb = T(x, base_y, z) @ Ry(face) @ S(scale)
    m1 = mb @ T(*ARM["j1"]) @ Ry(yaw)
    m2 = m1 @ T(*ARM["j2"]) @ Rz(-a)
    m3 = m2 @ T(*ARM["j3"]) @ Rz(e)
    m5 = m3 @ T(*ARM["j5"]) @ Rz(a - e - 0.15)
    for name, m in (("robot_base", mb), ("robot_j1", m1), ("robot_j2", m2), ("robot_j3", m3), ("robot_j5", m5)):
        place(name, 0, m=m, coll="preview")
        if detailed and name in ("robot_j2", "robot_j3", "robot_j5"):
            place(name + "_detail", 0, m=m, coll="preview")


def part(x, z, size, rot=0.0):
    w, d = size
    place("part", x, 0, z, rot, coll="preview", scale=(w * 0.74, 1, d * 0.7))
    fixture = T(x, 0, z) @ Ry(rot)
    for sx in (-1, 1):
        for sz in (-1, 1):
            px, pz = sx * (w / 2 - .16), sz * (d / 2 - .16)
            pivot = fixture @ T(px, 1.27, pz) @ Ry(math.atan2(pz, -px))
            place("clamp_body", 0, m=pivot, coll="preview")
            place("clamp_arm", 0, m=pivot @ Rz(-.12), coll="preview")


def operator_preview(x, z, rot):
    pelvis = T(x, .93, z) @ Ry(rot)
    chest = pelvis @ T(0, .08, 0)
    head = chest @ T(0, .602, 0)
    for limb, matrix in (("hips", pelvis), ("torso", chest), ("head", head), ("helmet", head)):
        place("worker_" + limb, 0, m=matrix, coll="preview")
    for side in (-1, 1):
        thigh = pelvis @ T(side * .10, -.04, 0)
        knee = thigh @ T(0, -.45, 0)
        shoulder = chest @ T(side * .23, .50, 0) @ Rz(side * .065)
        for limb, matrix in (("thigh", thigh), ("shank", knee), ("boot", knee @ T(0, -.353, 0)),
                             ("sleeve", shoulder), ("forearm", shoulder @ T(0, -.30, 0))):
            place("worker_" + limb, 0, m=matrix, coll="preview")


# ───────────── ограждения, ячейки, ширмы ─────────────


def fence(g, a, b_, h=1.9, mesh=True):
    """Жёлтое ограждение: стойки с пятками через ~1,3 м, отбойник понизу, три поручня, лёгкая сетка."""
    dx, dz = b_[0] - a[0], b_[1] - a[1]
    ln = math.hypot(dx, dz)
    if ln < 0.05:
        return
    n = max(1, round(ln / 1.3))
    rot = -math.atan2(dz, dx)
    for i in range(n + 1):
        x, z = a[0] + dx * i / n, a[1] + dz * i / n
        put(g, "M_paint", YELLOW, (0.07, h, 0.07), (x, 0, z), rot)
        put(g, "M_paint", YELLOW, (0.18, 0.012, 0.18), (x, 0, z), rot)
    mx, mz = (a[0] + b_[0]) / 2, (a[1] + b_[1]) / 2
    put(g, "M_paint", YELLOW, (ln, 0.14, 0.03), (mx, 0.02, mz), rot)
    for y, t in ((h - 0.03, 0.06), (h * 0.66, 0.045), (h * 0.36, 0.045)):
        box(g, "M_paint", YELLOW, (ln, t, t), (mx, y, mz), rot)
    if mesh:
        panel(g, "M_wire", "#6a7076", ln, h - 0.3, (mx, (h - 0.3) / 2 + 0.17, mz), rot)


def cage(g, x0, x1, zc, d, toward, h=1.9):
    """Станция линии: жёлтая клетка вокруг кондуктора (к роботу открыта), у внешней стенки — белый ящик."""
    z0, z1 = zc - d / 2, zc + d / 2
    outer = x0 if toward > 0 else x1
    inner = x1 if toward > 0 else x0
    fence(g, (x0, z0), (x1, z0), h)
    fence(g, (x0, z1), (x1, z1), h)
    fence(g, (outer, z0), (outer, z1), h)
    # стойки у робота и верхняя связь — клетка читается рамой
    for z in (z0, z1):
        put(g, "M_paint", YELLOW, (0.09, h + 0.3, 0.09), (inner, 0, z))
    box(g, "M_paint", YELLOW, (0.07, 0.07, d), (inner, h + 0.27, zc))
    box(g, "M_paint", YELLOW, (0.06, 0.06, d), (outer, h + 0.27, zc))
    for z in (z0, z1):
        box(g, "M_paint", YELLOW, (abs(x1 - x0), 0.06, 0.06), ((x0 + x1) / 2, h + 0.27, z))
        put(g, "M_paint", YELLOW, (0.07, h + 0.3, 0.07), (outer, 0, z))
    # световая завеса у входа робота
    for z in (z0 + 0.2, z1 - 0.2):
        put(g, "M_dark", "#2a2e33", (0.08, 1.6, 0.08), (inner - toward * 0.1, 0, z))
        box(g, "M_glow_amber", "#fff", (0.03, 0.04, 0.03), (inner - toward * 0.1, 1.62, z))
    flat(g, "M_paint", YELLOW, 0.14, d - 0.2, (inner - toward * 0.25, 0.004, zc))


def green_box(g, x0, x1, z, depth=3.0, h=4.4):
    """Зелёная камера в голове линии 1: три стены из сварочных штор на тёмном каркасе, открыта к линии."""
    zb = z - depth
    for x in (x0, x1):
        for zz in (zb, z):
            put(g, "M_dark", "#2c3136", (0.1, h, 0.1), (x, 0, zz))
    xm = (x0 + x1) / 2
    w = x1 - x0
    for zz in (zb,):
        panel(g, "M_curtain", GREEN, w - 0.1, h - 0.3, (xm, (h - 0.3) / 2 + 0.15, zz))
    for x in (x0, x1):
        panel(g, "M_curtain", GREEN, depth - 0.1, h - 0.3, (x, (h - 0.3) / 2 + 0.15, z - depth / 2), math.pi / 2)
    # каркас: верх и средние ригели
    for yy in (h, h / 2):
        box(g, "M_dark", "#2c3136", (w, 0.08, 0.08), (xm, yy, zb))
        box(g, "M_dark", "#2c3136", (w, 0.08, 0.08), (xm, yy, z))
        for x in (x0, x1):
            box(g, "M_dark", "#2c3136", (0.08, 0.08, depth), (x, yy, z - depth / 2))


def screen(g, x0, x1, z, h=4.4):
    """Плоская зелёная ширма в голове линии 2: полотна между тёмными стойками."""
    ln = x1 - x0
    n = max(1, round(ln / 2))
    step = ln / n
    for i in range(n + 1):
        x = x0 + step * i
        put(g, "M_dark", "#2c3136", (0.1, h, 0.1), (x, 0, z))
        put(g, "M_dark", "#2c3136", (0.5, 0.05, 0.5), (x, 0, z))
    for i in range(n):
        panel(g, "M_curtain", GREEN, step - 0.08, h - 0.35, (x0 + step * (i + 0.5), (h - 0.35) / 2 + 0.2, z))
    for yy in (0.2, h / 2, h):
        box(g, "M_dark", "#2c3136", (ln, 0.07, 0.07), (x0 + ln / 2, yy, z))


def platform(g, x0, x1, z, depth=1.4, y=2.4):
    """Площадка обслуживания над головой линии: настил, жёлтые перила, лестница."""
    xm = (x0 + x1) / 2
    put(g, "M_grill", "#7f868d", (x1 - x0, 0.08, depth), (xm, y, z))
    for x in np.linspace(x0 + 0.1, x1 - 0.1, max(2, round((x1 - x0) / 2.5) + 1)):
        for zz in (z - depth / 2 + 0.05, z + depth / 2 - 0.05):
            put(g, "M_paint", YELLOW, (0.1, y, 0.1), (x, 0, zz))
    gy = G(0, y + 0.08, 0, 0, g)
    fence(gy, (x0, z + depth / 2 - 0.03), (x1, z + depth / 2 - 0.03), 1.1, mesh=False)
    fence(gy, (x0, z - depth / 2 + 0.03), (x1, z - depth / 2 + 0.03), 1.1, mesh=False)
    # лестница сбоку
    beam(g, "M_paint", YELLOW, (x1 + 0.35, 0, z + 1.6), (x1 + 0.35, y, z), 0.08)
    beam(g, "M_paint", YELLOW, (x1 + 1.05, 0, z + 1.6), (x1 + 1.05, y, z), 0.08)
    for i in range(1, 9):
        t = i / 9
        box(g, "M_grill", "#7f868d", (0.7, 0.04, 0.25), (x1 + 0.7, y * t, z + 1.6 * (1 - t)))


def spine(g, L):
    """Хребет линии с рельсами внизу и секционными кабель-каналами по краям."""
    sx0, sx1 = L["spine"]["x"]
    sz0, sz1 = L["spine"]["z"]
    ln = sz1 - sz0
    zm = (sz0 + sz1) / 2
    bw = 0.55 if not L["spine"]["solid"] else 0.7
    rail = L.get("rail")
    for sign, x in ((-1, sx0 + bw / 2), (1, sx1 - bw / 2)):
        if rail and sign == -1:
            put(g, "M_paint", SPINE, (.24, .19, ln), (sx0 + .12, 0, zm))
            put(g, "M_metal", "#848d95", (.247, .026, ln), (sx0 + .12, .19, zm))
            continue
        put(g, "M_paint", SPINE, (bw, 0.6, ln), (x, 0, zm))
        put(g, "M_dark", "#515961", (bw + .027, .031, ln), (x, .577, zm))
        put(g, "M_metal", "#838c95", (.036, .021, ln - .08), (x - sign * (bw / 2 - .022), .607, zm))
        box(g, "M_dark", "#414952", (.012, .094, ln), (x + sign * (bw / 2 + .002), .106, zm))
        for start in np.arange(sz0 + .22, sz1 - .38, 2.8):
            end = min(start + 2.77, sz1 - .22)
            center = (start + end) / 2
            put(g, "M_dark", "#353d46", (.194, .098, end - start), (x, .61, center))
            put(g, "M_paint", "#535c65", (.21, .023, end - start), (x, .701, center))
            for z in (start + .058, end - .058):
                box(g, "M_metal", "#848d95", (.241, .019, .064), (x, .724, z))
    cx0, cx1 = sx0 + (.24 if rail else bw), sx1 - bw
    put(g, "M_dark", "#34383d", (cx1 - cx0, 0.05, ln), ((cx0 + cx1) / 2, 0, zm))
    center = L["robotX"] if rail else (cx0 + cx1) / 2
    tie_width = 1.52 if rail else cx1 - cx0
    gauge = rail["halfGauge"] if rail else .5
    rail_top = rail["top"] if rail else .234
    z = sz0 + 0.6
    while z < sz1 - 0.3:
        put(g, "M_dark", "#4a5056", (tie_width, 0.08, 0.16), (center, 0.05, z))
        if rail:
            for x in (center - gauge, center + gauge):
                for dx in (-.053, .053):
                    cyl(g, "M_dark", "#545e67", .014, .012, (x + dx, .159, z), segs=6)
        z += 1.2
    for xr in (center - gauge, center + gauge):
        put(g, "M_dark", "#525862", (.142, .023, ln - .4), (xr, .13, zm))
        put(g, "M_metal", "#66717b", (.057, .065, ln - .4), (xr, .151, zm))
        put(g, "M_metal", "#717c86", (.086, .022, ln - .4), (xr, .209, zm))
        put(g, "M_rail", "#9aa9b4", (.052, .004, ln - .4), (xr, rail_top - .004, zm))
    # перемычки между станциями (линии 2, 3)
    for zb in L["spine"]["bars"]:
        put(g, "M_paint", SPINE, (cx1 - cx0, 0.12, 0.6), ((cx0 + cx1) / 2, 0.05, zb))


def build_line(g, L, li):
    toward = 1 if L["robotX"] > L["fixtureX"] else -1
    d = min_gap(L["fixtures"]) - 0.3
    w, dd = L["fixtureSize"]
    fx = A.fixture_asset(w, dd, detailed=L["id"] == "line3")
    outer = L["cageX"][0] if toward > 0 else L["cageX"][1]
    # клетка — от внешнего ограждения до кондуктора: сам кондуктор стоит снаружи, у дорожки робота (как на схеме)
    edge = L["fixtureX"] - toward * (w / 2 + 0.05)
    cx0, cx1 = sorted((outer, edge))
    for i, z in enumerate(L["fixtures"]):
        place(fx, L["fixtureX"], 0, z)
        part(L["fixtureX"], z, L["fixtureSize"])
        cage(g, cx0, cx1, z, d, toward)
        place("bin_white", outer + toward * 1.25, 0, z + (0.5 if i % 2 else -0.5), math.pi / 2)
    spine(g, L)
    rail = L.get("rail")
    if rail:
        build_rail_hardware(g, L)
    face = math.pi if toward > 0 else 0.0
    for i, z in enumerate(L["robots"]):
        x = L["robotX"]
        hub = L.get("hub") if i == len(L["robots"]) - 1 else None
        if hub:
            # робот узла у фронта: стоит ближе к своей паре и дотягивается до четырёх кондукторов
            x, z = hub["robot"]
        if rail:
            preview_carriage(rail, x, z)
        yaw = (.35 if i % 2 else -.35) + (math.pi if rail else 0)
        robot(x, z, face, 1.3, yaw=yaw, a=0.55 + 0.1 * (i % 2), e=0.1,
              detailed=li == 2 and i == 2, base_y=rail["deck"] if rail else 0)
        if not hub:
            place("dresser", x - toward * (2.24 if rail else 1.0), 0, z + 1.6)
    # шкафы роботов — снаружи, за ограждением подачи
    if L["feed"]:
        fd = min_gap(L["feed"]["z"]) - 0.3
        for z in L["feed"]["z"]:
            cage(g, L["feed"]["x"][0], L["feed"]["x"][1], z, fd, -toward)
            place("bin_white", (L["feed"]["x"][0] + L["feed"]["x"][1]) / 2 + toward * 0.6, 0, z, math.pi / 2)
    sx0, sx1 = L["spine"]["x"]
    sz0 = L["spine"]["z"][0]
    cage_end = L["fixtures"][-1] + d / 2
    right = L["feed"]["x"][1] if L["feed"] else sx1 + 0.9
    right_from = L["feed"]["z"][-1] + (min_gap(L["feed"]["z"]) - 0.3) / 2 if L["feed"] else sz0 - 0.6
    end = L["end"]
    left = L["cageX"][0]
    fence(g, (left, cage_end), (left, end))
    fence(g, (left, end), (sx0 - 0.4, end))
    fence(g, (sx1 + 0.4, end), (right, end))
    fence(g, (right, right_from), (right, end))
    head = sz0 - 0.4
    if L["screen"]:
        # зелёная камера сварки в голове линии (три стены, открыта к линии) и площадка с жёлтыми перилами перед ней
        green_box(g, left - 0.8, right + 1.1, head, 4.6)
        platform(g, left, right, head - 1.2)
        place("cabinet_small", right + 0.6, 0, head - 3.6, -math.pi / 2)
    else:
        fence(g, (left, head), (right, head))
        platform(g, left + 0.5, sx1, head - 0.4)


# ───────────── ячейки ─────────────


def build_cells(g):
    x, zs = CELLS["x"], CELLS["z"]
    w, d = CELLS["size"]
    xl = x - w / 2 - 0.9
    xr = x + w / 2 + 0.9
    top = zs[0] - d / 2 - 0.6
    bottom = zs[-1] + d / 2 + 0.6
    fence(g, (xl, top), (xr, top))
    fence(g, (xl, bottom), (xr, bottom))
    fence(g, (xl, top), (xl, bottom))
    zf = top
    for z in zs:
        fence(g, (xr, zf), (xr, z - 1.4))
        zf = z + 1.4
    fence(g, (xr, zf), (xr, bottom))
    fx = A.fixture_asset(*CELLS["fixtureSize"])
    for i, z in enumerate(zs):
        # жёлтая рама ячейки
        for sx in (-1, 1):
            for sz in (-1, 1):
                put(g, "M_paint", CELL_RED, (0.16, 2.5, 0.16), (x + sx * w / 2, 0, z + sz * d / 2))
        for sz in (-1, 1):
            box(g, "M_paint", CELL_RED, (w, 0.18, 0.18), (x, 2.5, z + sz * d / 2))
            fence(g, (x - w / 2, z + sz * d / 2), (x + w / 2, z + sz * d / 2), 1.9)
        for sx in (-1, 1):
            box(g, "M_paint", CELL_RED, (0.18, 0.18, d), (x + sx * w / 2, 2.5, z))
        # станок слева от ячейки: белый корпус, красная тара с деталями
        put(g, "M_paint", "#d4372e", (0.9, 0.5, 0.8), (xl - 1.0, 0, z + 0.2))
        fence(g, (x - w / 2, z - d / 2), (x - w / 2, z + d / 2), 1.9)
        robot(CELLS["robotX"], z, 0.0, 1.0, yaw=(0.5 if i % 2 else -0.5), a=0.5, e=0.0)
        for dz in (-CELLS["fixtureDz"], CELLS["fixtureDz"]):
            place(fx, CELLS["fixtureX"], 0, z + dz)
            part(CELLS["fixtureX"], z + dz, CELLS["fixtureSize"])
        place("enclosure", x - w / 2 + 0.9, 0, z - d / 2 + 1.0)
        place("controller", x - w / 2 + 0.7, 0, z + d / 2 - 0.8, math.pi / 2)
        place("welder", xl - 1.1, 0, z - 1.4, math.pi / 2)
        place("cabinet_small", xl - 0.6, 0, z + 1.6, -math.pi / 2)
    t = CELLS["table"]
    place("cell_table", t["x"], 0, t["z"])
    for px in (42.6, 45, 47.4, 49.8):
        flat(g, "M_paint", YELLOW, 1.6, 0.5, (px, 0.004, bottom + 2.4))


# ───────────── тара ─────────────


def stock(spots, seed, kinds):
    for i, r in enumerate(spots):
        kind = kinds[math.floor(hash1(seed + i * 3.7) * len(kinds))]
        x, z = r["x"], r["z"]
        if kind in ("blue", "blue2"):
            place("gbox_blue", x, 0, z, math.pi / 2)
            if kind == "blue2":
                place("gbox_blue", x, 0.97, z, math.pi / 2)
        elif kind == "grey":
            place("gbox_grey", x, 0, z, math.pi / 2)
        elif kind == "white":
            place("bin_white", x, 0, z, math.pi / 2)
        elif kind == "pallet":
            place("pallet_sheets", x, 0, z, math.pi / 2)
        elif kind == "boxes":
            place("pallet_boxes", x, 0, z, math.pi / 2)
        elif kind == "red":
            place("gbox_red", x, 0, z, math.pi / 2)


# ───────────── зал ─────────────


def wall_service_span(x, z, yaw=0):
    place("wall_ladder_tray", x, 0, z, yaw)
    place("wall_overhead_services", x, 0, z, yaw)


def wall_switchboard(x, z, yaw=0):
    wall = G(x, 0, z, yaw)
    cabinet = wall.p(0, 0, .30)
    place("epanel", *cabinet, yaw)
    place("wall_electric_drop", x, 0, z, yaw)


def hall(g):
    x0, x1, z0, z1, h = HALL["x0"], HALL["x1"], HALL["z0"], HALL["z1"], HALL["h"]
    bay = BAY
    base_h = 1.2
    # стены: светлые сэндвич-панели, тёмный цоколь, ригели, лента окон
    x = x0
    while x < x1:
        cx = x + bay / 2
        put(g, "M_clad", "#cfd3d6", (bay, h - base_h, 0.2), (cx, base_h, z0), uv_scale=(1, 1))
        put(g, "M_paint", "#50565c", (bay, base_h, 0.26), (cx, 0, z0))
        for yy in (3.2, 6.4):
            put(g, "M_paint", "#8d949a", (bay, 0.14, 0.14), (cx, yy, z0 + 0.17))
        put(g, "M_glow_window", "#fff", (bay - 1.6, 1.0, 0.05), (cx, h - 2.9, z0 + 0.13))
        wall_service_span(cx, z0)
        x += bay
    for side in (-1, 1):
        xs = x0 if side < 0 else x1
        gate = -14 if side < 0 else 8
        z = z0
        while z < z1:
            ln = min(bay, z1 - z)
            put(g, "M_clad", "#c9cdd0", (0.2, h - base_h, ln), (xs, base_h, z + ln / 2))
            put(g, "M_paint", "#50565c", (0.26, base_h, ln), (xs, 0, z + ln / 2))
            for yy in (3.2, 6.4):
                spans = [(z, min(gate - 2.65, z + ln)), (max(z, gate + 2.65), z + ln)] if yy < 4.6 else [(z, z + ln)]
                for start, end in spans:
                    if start < end:
                        put(g, "M_paint", "#8d949a", (0.14, 0.14, end - start), (xs - side * 0.17, yy, (start + end) / 2))
            put(g, "M_glow_window", "#fff", (0.05, 1.0, ln - 1.6), (xs - side * 0.13, h - 2.9, z + ln / 2))
            wall_service_span(xs, z + ln / 2, -side * math.pi / 2)
            z += bay
    # колонны с «зеброй», светильники над ними
    x = x0
    while x <= x1 + 1e-6:
        place("column", x, 0, z0 + 0.45)
        if x0 < x < x1:
            place("lamp_wall", x + bay / 2, h - 1.9, z0 + 0.15)
        x += bay
    z = z0 + bay
    while z < z1:
        place("column", x0 + 0.45, 0, z, math.pi / 2)
        place("column", x1 - 0.45, 0, z, math.pi / 2)
        place("lamp_wall", x0 + 0.15, h - 1.9, z - bay / 2, math.pi / 2)
        place("lamp_wall", x1 - 0.15, h - 1.9, z - bay / 2, -math.pi / 2)
        z += bay
    # подкрановые балки
    put(g, "M_paint", "#4f565d", (x1 - x0, 0.8, 0.5), (0, h - 1.0, z0 + 0.6))
    put(g, "M_paint", "#4f565d", (0.5, 0.8, z1 - z0), (x0 + 0.6, h - 1.0, (z0 + z1) / 2))
    put(g, "M_paint", "#4f565d", (0.5, 0.8, z1 - z0), (x1 - 0.6, h - 1.0, (z0 + z1) / 2))
    # ворота, щиты, пожарные шкафы
    place("sectional_gate", x1, 0, 8, -math.pi / 2)
    place("sectional_gate", x0, 0, -14, math.pi / 2)
    for xx in (-47, -21, 8, 33):
        wall_switchboard(xx, z0)
    wall_switchboard(x0, -21.2, math.pi / 2)
    wall_switchboard(x1, 13.5, -math.pi / 2)
    for xx in (-27, 14, 46):
        place("fire_cab", xx, 0, z0 + 0.25)
    for xx in (-52, -32, -12, 22, 42.7, 52):
        place("wall_pneumatic_drop", xx, 0, z0)
    for zz in (-28, 1.6, 25.9):
        place("wall_pneumatic_drop", x0, 0, zz, math.pi / 2)
        place("wall_pneumatic_drop", x1, 0, zz, -math.pi / 2)


def envelope():
    """Передняя стена (front) и перекрытие (roof) — живая сцена прячет их, когда камера снаружи."""
    x0, x1, z0, z1, h = HALL["x0"], HALL["x1"], HALL["z0"], HALL["z1"], HALL["h"]
    bay = BAY
    with target("world:statics"):
        put(WORLD, "M_paint", "#50565c", (x1 - x0, 1.2, 0.26), (0, 0, z1))
    with target("world:front"):
        x = x0
        while x < x1:
            cx = x + bay / 2
            put(WORLD, "M_clad", "#cfd3d6", (bay, h - 1.2, 0.2), (cx, 1.2, z1))
            put(WORLD, "M_glow_window", "#fff", (bay - 1.6, 1.0, 0.05), (cx, h - 2.9, z1 - 0.13))
            place("wall_overhead_services", cx, .56, z1, math.pi, coll="front")
            x += bay
        put(WORLD, "M_paint", "#4f565d", (x1 - x0, 0.8, 0.5), (0, h - 1.0, z1 - 0.6))
        for xx in (-30, 20):
            place("sectional_gate_front", xx, 0, z1, math.pi, coll="front")
    x = x0
    while x <= x1 + 1e-6:
        place("column", x, 0, z1 - 0.45, 0, coll="front")
        x += bay
    with target("world:roof"):
        roof_y = h + 2.38
        put(WORLD, "M_clad", "#555d66", (x1 - x0, .13, z1 - z0), (0, roof_y, (z0 + z1) / 2), uv_scale=(.25, .6))
        for z in (z0, z1):
            put(WORLD, "M_clad", "#687079", (x1 - x0, roof_y - h + .04, .16), (0, h - .02, z))
        for x in (x0, x1):
            put(WORLD, "M_clad", "#687079", (.16, roof_y - h + .04, z1 - z0), (x, h - .02, (z0 + z1) / 2))
        z = z0 + bay
        while z < z1:
            put(WORLD, "M_paint", "#5d636a", (x1 - x0, 0.22, 0.22), (0, h + 0.1, z))
            put(WORLD, "M_paint", "#5d636a", (x1 - x0, 0.22, 0.22), (0, h + 1.9, z))
            x = x0
            while x < x1:
                put(WORLD, "M_paint", "#6b7178", (0.1, 1.8, 0.1), (x, h + 0.2, z))
                beam(WORLD, "M_paint", "#6b7178", (x, h + 0.2, z), (x + 2.5, h + 1.9, z), 0.09)
                x += 2.5
            z += bay
        x = x0 + 5
        while x < x1:
            put(WORLD, "M_paint", "#555b61", (0.18, 0.25, z1 - z0), (x, h + 2.1, (z0 + z1) / 2))
            x += 10
    for xx in [L["robotX"] for L in LINES] + [CELLS["x"]]:
        z = -26
        while z <= 18:
            place("lamp_bay", xx, h - 1.3, z, coll="roof")
            z += 7


# ───────────── всё вместе ─────────────


def build():
    A.define_all()
    define_wall_services()
    define_rail_assets(LINES[2]["rail"])
    g = WORLD
    with target("world:statics"):
        hall(g)
        for i, L in enumerate(LINES):
            build_line(g, L, i)
        build_cells(g)
        extras(g)
    stock(SPOTS["line1Left"], 1, ["blue2", "blue2", "blue", "boxes", "pallet"])
    stock(SPOTS["line1Right"], 2, ["blue2", "blue", "blue2", "empty"])
    stock(SPOTS["line2Left"], 3, ["white", "grey", "grey", "pallet", "empty"])
    stock(SPOTS["line2Right"], 4, ["empty"])  # на схеме места справа от линии 2 пустые
    stock(SPOTS["line3Left"], 5, ["blue2", "white", "boxes", "blue"])
    stock([SPOTS["cellsRight"][0]], 6, ["red"])
    stock(SPOTS["cellsRight"][1:], 7, ["white", "boxes", "blue2", "pallet"])
    operator_preview(LINES[2]["cageX"][0] - .6, LINES[2]["fixtures"][4] - .24, math.pi / 2)
    operator_preview(-22.8, 19, .85 * math.pi)
    envelope()


def extras(g):
    L2 = LINES[1]
    # линия 1: белый станок в конце дорожки, синие шкафы, красный контейнер, тележка
    place("machine_white", -41.5, 0, 9.9)
    put(g, "M_paint", "#1c4b98", (1.6, 1.3, 1.4), (-51.4, 0, 7.0))
    put(g, "M_paint", BLUE, (1.4, 1.0, 1.2), (-49.6, 0, 8.1))
    box(g, "M_glow_green", "#fff", (0.2, 0.2, 0.05), (-51.9, 1.1, 7.72))
    place("cart_bin", -45.4, 0, 12.4)
    place("gbox_red", -32.4, 0, 9.8)
    # линия 2: белые шкафы между станциями, длинный синий шкаф справа, тара у фронта
    for z in L2["spine"]["bars"]:
        place("cabinet_small", L2["cageX"][0] - 0.7, 0, z, -math.pi / 2)
    for i in range(9):
        place("line_panel", -.2, 0, 8.4 + (i - 4) * 1.05, math.pi / 2, scale=(1.03, 1.18, 1.15))
    # узел у фронта: последний робот линии 2 варит свою пару и эти два кондуктора, не сходя с места
    hub = L2["hub"]
    for fxz in hub["fixtures"]:
        place(A.fixture_asset(*hub["size"]), fxz[0], 0, fxz[1], math.pi / 2)
        part(fxz[0], fxz[1], hub["size"], math.pi / 2)
    for xx in (-7.4, -5.4, -3.4):
        place("cone", xx, 0, 15.4)
    for xx, zz in ((-15.2, 13.6), (-13.6, 13.6), (-15.2, 15.2)):
        place("bin_white", xx, 0, zz)
    for xx in (-11.6, -8.6, -5.6):
        for zz in (18.2, 20.6):
            place("cart_bin", xx, 0, zz)
    place("rack_blue", -14.2, 0, 19.4)
    place("cart_bin", 7.0, 0, 14.6, math.pi)
    # линия 3: шкафы справа, отбойники, у фронта — красный контейнер, синий шкаф, белый станок
    for z in (-24, -19.5, -14, -9.5, -3, 1.5, 7.5):
        place("cabinet_line3", 30.6, 0, z, math.pi / 2)
    z = -26
    while z <= 14:
        for dz in (-0.5, 0.5):
            place("bollard", 33.6, 0, z + dz)
        z += 4.8
    place("isolation_rack", 18.6, 0, 17.6)
    # В файле Blender видна тележка с грузом у изолятора; в GLB эти экземпляры двигает сценарий.
    for asset in ("agv_drive", "agv_panel_rack"):
        place(asset, 18.6, .02, 19.3, math.pi, coll="preview")
    w, d = LINES[2]["fixtureSize"]
    place("part", 18.6, .27, 19.3, math.pi, coll="preview", scale=(w * .74, 1, d * .7))
    for i in range(6):
        place("line_panel", 23.8 + (i - 2.5), 0, 16.9)
    place("machine_white", 28.2, 0, 16.9, 0)
