"""
Ассеты цеха по референсу: робот (по суставам — шаблон живой сцены), деталь на кондукторе, кондукторы, тара
(синие и красные сетчатые контейнеры, белые ящики, поддоны с листами, тележки, стеллаж), шкафы, колонны, светильники.
Локальные координаты: низ — y = 0; размеры — метры.
"""

import math

from core import G, beam, box, cyl, define, flat, panel, put, rod

ORANGE = "#f06a10"
YELLOW = "#f2c014"
BLUE = "#1d55c4"
BLUE_DARK = "#173f93"
RED = "#cf2f27"
STEEL = "#c3c8cd"
DARK = "#2f3337"
GREY = "#5b6168"
WHITE = "#e9ebed"

# ───────────── робот (суставы — как ARM в src/showcase/body3d/shop.ts) ─────────────
# base: постамент; j1 на (0, 0.62, 0) — поворот колонны; j2 на (0.16, 0.56, 0) от j1 — плечо;
# j3 на (0, 1.24, 0) от j2 — локоть; j5 на (1.22, 0.1, 0) от j3 — кисть; горелка/клещи — на (0.08, −0.68, 0) от j5.


def robot_base(g):
    put(g, "M_dark", "#2a2e32", (1.12, 0.05, 1.12), (0, 0, 0))
    for sx in (-1, 1):
        for sz in (-1, 1):
            cyl(g, "M_metal", "#9aa1a8", 0.035, 0.06, (sx * 0.46, 0.08, sz * 0.46), segs=8)
    put(g, "M_paint", "#3b4046", (0.8, 0.34, 0.8), (0, 0.05, 0))
    put(g, "M_hazard", "#ffffff", (0.82, 0.05, 0.82), (0, 0.33, 0), uv_scale=(2, 2))
    cyl(g, "M_paint", ORANGE, 0.37, 0.2, (0, 0.49, 0), r_top=0.33, segs=24)
    put(g, "M_dark", "#454a50", (0.2, 0.16, 0.3), (-0.42, 0.39, 0))
    rod(g, "M_rubber", "#16181a", (-0.5, 0.45, 0.05), (-0.55, 0.05, 0.35), 0.035)


def robot_j1(g):
    cyl(g, "M_metal", "#7b8188", 0.35, 0.05, (0, 0.0, 0), segs=24)
    cyl(g, "M_paint", ORANGE, 0.33, 0.14, (0, 0.08, 0), segs=24)
    put(g, "M_paint", ORANGE, (0.62, 0.42, 0.58), (0.05, 0.12, 0))
    cyl(g, "M_paint", ORANGE, 0.25, 0.68, (0.16, 0.56, 0), "z", segs=20)
    cyl(g, "M_metal", "#8d939a", 0.13, 0.72, (0.16, 0.56, 0), "z", segs=16)
    cyl(g, "M_dark", "#3a3f45", 0.12, 0.26, (-0.22, 0.32, 0.31), "z", segs=14)
    cyl(g, "M_dark", "#3a3f45", 0.11, 0.24, (-0.2, 0.26, -0.31), "z", segs=14)
    cyl(g, "M_metal", "#9aa1a8", 0.08, 0.03, (-0.22, 0.32, 0.45), "z", segs=12)
    rod(g, "M_rubber", "#16181a", (-0.32, 0.05, 0.18), (-0.14, 0.55, 0.36), 0.04)


def robot_j2(g):
    cyl(g, "M_paint", ORANGE, 0.22, 0.42, (0, 0, 0), "z", segs=20)
    beam(g, "M_paint", ORANGE, (0.0, 0.06, 0), (0.0, 1.2, 0), 0.34, 0.28)
    box(g, "M_paint", "#d95f0e", (0.05, 0.9, 0.3), (0.17, 0.62, 0))
    cyl(g, "M_paint", ORANGE, 0.19, 0.38, (0, 1.24, 0), "z", segs=20)
    cyl(g, "M_dark", "#3a3f45", 0.14, 0.22, (0, 0, -0.42), "z", segs=14)
    rod(g, "M_dark", "#4a4f55", (-0.26, 0.14, -0.25), (-0.13, 0.95, -0.25), 0.075, 14)
    rod(g, "M_metal", "#b9bfc5", (-0.13, 0.95, -0.25), (-0.05, 1.16, -0.25), 0.03, 8)
    rod(g, "M_rubber", "#16181a", (-0.2, 0.2, 0.22), (-0.17, 1.12, 0.22), 0.045)


def robot_j3(g):
    box(g, "M_paint", ORANGE, (0.56, 0.42, 0.42), (0.08, 0.08, 0))
    box(g, "M_dark", "#3a3f45", (0.32, 0.3, 0.36), (-0.36, 0.1, 0))
    for z in (-0.1, 0.0, 0.1):
        cyl(g, "M_metal", "#8d939a", 0.06, 0.06, (-0.54, 0.1, z), "x", segs=10)
    cyl(g, "M_paint", ORANGE, 0.14, 0.8, (0.7, 0.1, 0), "x", segs=18, r_top=0.1)
    rod(g, "M_rubber", "#16181a", (-0.2, 0.33, 0.1), (1.0, 0.24, 0.1), 0.05)
    for x in (0.3, 0.7):
        cyl(g, "M_dark", "#2a2d31", 0.06, 0.05, (x, 0.29, 0.1), "x", segs=10)


def robot_j5(g):
    cyl(g, "M_paint", ORANGE, 0.1, 0.26, (0, 0, 0), "z", segs=16)
    cyl(g, "M_metal", "#8d939a", 0.08, 0.06, (0.0, -0.12, 0), segs=14)
    box(g, "M_dark", "#3d4247", (0.26, 0.22, 0.18), (0.06, -0.27, 0))
    box(g, "M_paint", "#59606a", (0.18, 0.15, 0.22), (-0.08, -0.22, 0))
    beam(g, "M_metal", "#9aa1a8", (0.15, -0.36, 0), (0.15, -0.63, 0), 0.05)
    beam(g, "M_metal", "#9aa1a8", (0.15, -0.63, 0), (0.06, -0.63, 0), 0.05)
    cyl(g, "M_metal", "#c08a4a", 0.022, 0.08, (0.08, -0.65, 0), segs=8)


def part(g):
    """Штампованный узел на кондукторе (белый «X»): единичный квадрат 1×1, сцена растягивает под стол."""
    c = "#dfe2e5"
    y = 0.98
    for sz in (-1, 1):
        box(g, "M_paint", c, (1.0, 0.05, 0.12), (0, y, sz * 0.44))
    for sx in (-1, 1):
        box(g, "M_paint", c, (0.12, 0.05, 1.0), (sx * 0.44, y, 0))
    beam(g, "M_paint", c, (-0.4, y + 0.01, -0.4), (0.4, y + 0.01, 0.4), 0.05, 0.16)
    beam(g, "M_paint", c, (-0.4, y + 0.01, 0.4), (0.4, y + 0.01, -0.4), 0.05, 0.16)
    cyl(g, "M_paint", c, 0.13, 0.08, (0, y + 0.02, 0), segs=16)
    for sx, sz in ((-0.22, 0), (0.22, 0), (0, -0.22), (0, 0.22)):
        flat(g, "M_dark", "#3a3f44", 0.1, 0.1, (sx, y + 0.026, sz))


def define_robot():
    define("robot_base", robot_base, bevel=0.012, kit=True)
    define("robot_j1", robot_j1, bevel=0.015, kit=True)
    define("robot_j2", robot_j2, bevel=0.015, kit=True)
    define("robot_j3", robot_j3, bevel=0.015, kit=True)
    define("robot_j5", robot_j5, bevel=0.008, kit=True)
    define("part", part, bevel=0.0, kit=True)


# ───────────── кондуктор (стол с прижимами; рычаги прижимов и деталь — в живой сцене) ─────────────


def fixture_asset(w, d):
    name = f"fixture_{round(w * 100)}_{round(d * 100)}"

    def fn(g):
        for sx in (-1, 1):
            for sz in (-1, 1):
                put(g, "M_dark", "#30353a", (0.14, 0.74, 0.14), (sx * (w / 2 - 0.12), 0.0, sz * (d / 2 - 0.12)))
                put(g, "M_dark", "#30353a", (0.26, 0.02, 0.26), (sx * (w / 2 - 0.12), 0, sz * (d / 2 - 0.12)))
        for sz in (-1, 1):
            put(g, "M_dark", "#30353a", (w - 0.2, 0.12, 0.12), (0, 0.18, sz * (d / 2 - 0.12)))
        put(g, "M_dark", "#30353a", (w, 0.06, d), (0, 0.74, 0))
        put(g, "M_metal", "#9aa2aa", (w - 0.04, 0.04, d - 0.04), (0, 0.8, 0))
        # опоры и упоры узла, прижимы — синие стойки, жёлтые фиксаторы
        for sx in (-1, 1):
            for sz in (-1, 1):
                put(g, "M_metal", "#8a9198", (0.16, 0.12, 0.16), (sx * w * 0.28, 0.84, sz * d * 0.28))
                put(g, "M_paint", "#1f5fb0", (0.13, 0.43, 0.13), (sx * (w / 2 - 0.16), 0.84, sz * (d / 2 - 0.16)))
                put(g, "M_paint", "#1f5fb0", (0.2, 0.08, 0.2), (sx * (w / 2 - 0.16), 0.84, sz * (d / 2 - 0.16)))
        for sx, sz in ((-0.32, -0.3), (0.32, 0.3), (0.0, -0.36)):
            cyl(g, "M_metal", "#c7a352", 0.03, 0.2, (sx * w, 0.94, sz * d), segs=8)
        for sx in (-1, 1):
            put(g, "M_paint", YELLOW, (0.1, 0.1, d * 0.5), (sx * w * 0.42, 0.84, 0))
        # блок клапанов и шланги
        put(g, "M_paint", "#1f5fb0", (0.32, 0.22, 0.14), (0, 0.5, d / 2 - 0.05))
        rod(g, "M_rubber", "#1b1d20", (-0.1, 0.72, d / 2 - 0.05), (-w / 2 + 0.2, 0.9, d / 2 - 0.2), 0.012, 6)
        rod(g, "M_rubber", "#1b1d20", (0.1, 0.72, d / 2 - 0.05), (w / 2 - 0.2, 0.9, d / 2 - 0.2), 0.012, 6)

    # кондукторов десятки — без фасок: издалека их не видно, а треугольников без них в 3 раза меньше
    return define(name, fn, bevel=0.0)


# ───────────── тара ─────────────


def gbox(g, frame, mesh, w=1.4, d=1.2, h=0.95, load=None, top=True):
    """Сетчатый контейнер (гитербокс): рама из профиля, ножки, сетка, внутри — штабель штамповок."""
    for sx in (-1, 1):
        for sz in (-1, 1):
            put(g, "M_paint", frame, (0.07, h, 0.07), (sx * (w / 2 - 0.035), 0, sz * (d / 2 - 0.035)))
            put(g, "M_paint", frame, (0.14, 0.12, 0.14), (sx * (w / 2 - 0.07), 0, sz * (d / 2 - 0.07)))
    put(g, "M_paint", frame, (w, 0.06, d), (0, 0.1, 0))
    for yy in ([h - 0.03, h * 0.52] if top else [h * 0.52]):
        box(g, "M_paint", frame, (w, 0.05, 0.05), (0, yy, d / 2 - 0.025))
        box(g, "M_paint", frame, (w, 0.05, 0.05), (0, yy, -d / 2 + 0.025))
        box(g, "M_paint", frame, (0.05, 0.05, d), (w / 2 - 0.025, yy, 0))
        box(g, "M_paint", frame, (0.05, 0.05, d), (-w / 2 + 0.025, yy, 0))
    for sx in (-1, 0, 1):
        put(g, "M_paint", frame, (0.04, h - 0.16, 0.04), (sx * w * 0.25, 0.16, d / 2 - 0.02))
        put(g, "M_paint", frame, (0.04, h - 0.16, 0.04), (sx * w * 0.25, 0.16, -d / 2 + 0.02))
    hh = h - 0.18
    panel(g, "M_wire", mesh, w, hh, (0, 0.16 + hh / 2, d / 2 - 0.01))
    panel(g, "M_wire", mesh, w, hh, (0, 0.16 + hh / 2, -d / 2 + 0.01))
    panel(g, "M_wire", mesh, d, hh, (w / 2 - 0.01, 0.16 + hh / 2, 0), math.pi / 2)
    panel(g, "M_wire", mesh, d, hh, (-w / 2 + 0.01, 0.16 + hh / 2, 0), math.pi / 2)
    flat(g, "M_wire", mesh, w - 0.02, d - 0.02, (0, 0.17, 0))
    if load:
        for i in range(4):
            put(g, "M_metal", load if i % 2 else "#a9b0b7", (w * 0.82, 0.1, d * 0.78), (0, 0.18 + i * 0.13, 0), (i % 2) * 0.03)
            beam(g, "M_metal", "#8f979f", (-w * 0.35, 0.29 + i * 0.13, -d * 0.3), (w * 0.35, 0.29 + i * 0.13, d * 0.3), 0.03, 0.08)


def pallet(g, w=1.2, d=1.0):
    for sz in (-0.4, 0, 0.4):
        put(g, "M_matte", "#9c7a4f", (w, 0.1, 0.12), (0, 0, sz * d))
    for i in range(7):
        put(g, "M_matte", "#b8955f", (0.13, 0.025, d), (-w / 2 + 0.065 + i * (w - 0.13) / 6, 0.1, 0))


def define_stock():
    # тары в цехе сотни штук: без фасок (тонкий профиль с фаской — сотни треугольников, а издалека он такой же)
    define("gbox_blue", lambda g: gbox(g, BLUE, "#2c62cc", load="#8e959c"), bevel=0.0)
    define("gbox_blue_empty", lambda g: gbox(g, BLUE, "#2c62cc"), bevel=0.0)
    define("gbox_red", lambda g: gbox(g, RED, "#2c62cc", h=0.8, load=None), bevel=0.0)
    define("gbox_grey", lambda g: gbox(g, "#cfd3d7", "#9aa0a6", h=1.0, load="#8e959c"), bevel=0.0)

    def bin_white(g):
        """Светлый пластиковый ящик с крышкой-решёткой (на референсе — ряды белых ящиков у линии 2)."""
        put(g, "M_plastic", "#d4d8dc", (1.3, 0.12, 1.1), (0, 0, 0))
        put(g, "M_plastic", "#e3e6e9", (1.24, 0.8, 1.04), (0, 0.12, 0))
        for i in range(5):
            x = -0.5 + i * 0.25
            put(g, "M_plastic", "#cfd3d7", (0.04, 0.78, 1.08), (x, 0.13, 0))
        put(g, "M_plastic", "#eef0f2", (1.3, 0.05, 1.1), (0, 0.92, 0))
        for i in range(6):
            box(g, "M_plastic", "#c9cdd1", (1.2, 0.012, 0.03), (0, 0.975, -0.45 + i * 0.18))
        box(g, "M_dark", "#3a3f44", (0.3, 0.12, 0.01), (0, 0.6, 0.526))

    define("bin_white", bin_white, bevel=0.0)

    def pallet_sheets(g):
        pallet(g)
        put(g, "M_matte", "#d8c9a6", (1.16, 0.32, 0.96), (0, 0.125, 0))
        put(g, "M_matte", "#e6dcc2", (1.18, 0.03, 0.98), (0, 0.445, 0))
        for sx in (-1, 1):
            box(g, "M_dark", "#2f3337", (0.02, 0.36, 0.99), (sx * 0.3, 0.3, 0))

    define("pallet_sheets", pallet_sheets, bevel=0.0)

    def pallet_boxes(g):
        pallet(g)
        put(g, "M_matte", "#c8a676", (1.12, 0.5, 0.94), (0, 0.125, 0))
        put(g, "M_matte", "#c09c6a", (0.7, 0.36, 0.6), (0.12, 0.625, 0))
        box(g, "M_matte", "#ece7dc", (0.3, 0.2, 0.004), (0.2, 0.4, 0.472))

    define("pallet_boxes", pallet_boxes, bevel=0.0)

    def cart_bin(g):
        """Тележка с жёлтой рамой и белым ящиком (ряд у фронта линии 2)."""
        put(g, "M_paint", YELLOW, (1.1, 0.06, 1.3), (0, 0.18, 0))
        for sx in (-1, 1):
            put(g, "M_paint", YELLOW, (0.05, 0.9, 0.05), (sx * 0.52, 0.24, -0.62))
            box(g, "M_paint", YELLOW, (0.05, 0.05, 1.26), (sx * 0.53, 0.24, 0))
        beam(g, "M_paint", YELLOW, (-0.52, 1.14, -0.62), (0.52, 1.14, -0.62), 0.05)
        for dx, dz in ((-0.42, -0.5), (0.42, -0.5), (-0.42, 0.5), (0.42, 0.5)):
            cyl(g, "M_rubber", "#151515", 0.08, 0.05, (dx, 0.08, dz), "x", segs=12)
        put(g, "M_plastic", "#e3e6e9", (1.0, 0.7, 1.16), (0, 0.24, 0.02))
        put(g, "M_plastic", "#f0f2f4", (1.04, 0.04, 1.2), (0, 0.94, 0.02))

    define("cart_bin", cart_bin, bevel=0.0)

    def rack_blue(g):
        """Синий стеллаж-этажерка (у фронта линии 2)."""
        w, d, h = 1.6, 1.2, 2.0
        for sx in (-1, 1):
            for sz in (-1, 1):
                put(g, "M_paint", BLUE, (0.07, h, 0.07), (sx * w / 2, 0, sz * d / 2))
        for yy in (0.15, 0.65, 1.15, 1.65, h - 0.04):
            for sz in (-1, 1):
                box(g, "M_paint", BLUE, (w, 0.06, 0.06), (0, yy, sz * d / 2))
            for sx in (-1, 1):
                box(g, "M_paint", BLUE, (0.06, 0.06, d), (sx * w / 2, yy, 0))
            flat(g, "M_wire", "#2c62cc", w, d, (0, yy + 0.03, 0))
        for sx in (-1, 1):
            beam(g, "M_paint", BLUE, (sx * w / 2, 0.2, -d / 2), (sx * w / 2, 1.6, d / 2), 0.04)

    define("rack_blue", rack_blue, bevel=0.0)


# ───────────── шкафы, станки, мелочи ─────────────


def cabinet(g, w=0.8, h=2.0, dpt=0.5, color=WHITE):
    """Электрошкаф: цоколь, корпус, дверь со швом, ручка, лампы, табличка; лицом к +z."""
    put(g, "M_dark", "#2a2e32", (w + 0.04, 0.1, dpt + 0.04), (0, 0, 0))
    put(g, "M_paint", color, (w, h, dpt), (0, 0.1, 0))
    box(g, "M_dark", "#2b2e33", (0.012, h - 0.2, 0.01), (0, 0.1 + h / 2, dpt / 2 + 0.005))
    for sx in (-1, 1):
        box(g, "M_metal", "#8c9399", (0.025, 0.2, 0.03), (sx * 0.07, 0.1 + h * 0.55, dpt / 2 + 0.015))
    box(g, "M_glow_green", "#fff", (0.05, 0.05, 0.02), (-w / 4, h - 0.12, dpt / 2 + 0.01))
    box(g, "M_glow_amber", "#fff", (0.05, 0.05, 0.02), (-w / 4 + 0.1, h - 0.12, dpt / 2 + 0.01))
    box(g, "M_dark", "#2a2d31", (0.24, 0.16, 0.012), (w / 4, h - 0.3, dpt / 2 + 0.006))
    box(g, "M_grill", "#c8ccd0", (w * 0.6, 0.18, 0.012), (0, 0.35, dpt / 2 + 0.006))
    put(g, "M_paint", "#d0d4d8", (w * 0.5, 0.1, dpt * 0.7), (0, h + 0.1, 0))


def define_misc():
    define("cabinet_line3", lambda g: cabinet(g, 1.3, 1.7, 0.6), bevel=0.012)
    define("cabinet_small", lambda g: cabinet(g, 0.8, 1.9, 0.5), bevel=0.01)

    def controller(g):
        """Шкаф робота: тёмно-серый корпус, вентиляционная решётка, пульт сверху."""
        put(g, "M_paint", "#4b5158", (0.7, 1.1, 0.6), (0, 0, 0))
        box(g, "M_grill", "#9aa0a6", (0.5, 0.4, 0.012), (0, 0.5, 0.306))
        put(g, "M_paint", ORANGE, (0.72, 0.04, 0.62), (0, 1.1, 0))
        box(g, "M_dark", "#202326", (0.3, 0.2, 0.08), (0.1, 1.25, 0.1))

    define("controller", controller, bevel=0.01)

    def welder(g):
        """Сварочный источник: белый корпус, тёмный экран."""
        put(g, "M_paint", WHITE, (1.2, 1.5, 1.0), (0, 0, 0))
        box(g, "M_dark", "#26292d", (0.9, 0.5, 0.01), (0, 1.05, 0.505))
        box(g, "M_glow_screen", "#fff", (0.3, 0.18, 0.012), (-0.2, 1.1, 0.51))
        box(g, "M_grill", "#bfc3c7", (0.9, 0.3, 0.01), (0, 0.35, 0.505))
        put(g, "M_paint", "#d6d9dc", (1.0, 0.08, 0.8), (0, 1.5, 0))

    define("welder", welder, bevel=0.012)

    def dresser(g):
        """Стойка зачистки электродов."""
        put(g, "M_paint", "#80878e", (0.42, 0.95, 0.42), (0, 0, 0))
        put(g, "M_dark", "#3a3e44", (0.6, 0.25, 0.5), (0, 0.95, 0))
        cyl(g, "M_metal", "#a9b0b7", 0.08, 0.1, (0.15, 1.25, 0), segs=12)

    define("dresser", dresser, bevel=0.01)

    def bollard(g):
        cyl(g, "M_paint", YELLOW, 0.08, 1.1, (0, 0.55, 0), segs=14)
        cyl(g, "M_dark", "#202326", 0.082, 0.08, (0, 0.85, 0), segs=14)
        cyl(g, "M_metal", "#8a9198", 0.14, 0.01, (0, 0.005, 0), segs=14)

    define("bollard", bollard, bevel=0.0)

    def cone(g):
        cyl(g, "M_paint", ORANGE, 0.16, 0.7, (0, 0.38, 0), r_top=0.04, segs=14)
        box(g, "M_paint", "#f2f2f2", (0.22, 0.08, 0.22), (0, 0.45, 0))
        put(g, "M_dark", "#202326", (0.38, 0.03, 0.38), (0, 0, 0))

    define("cone", cone, bevel=0.0)

    def lamp_wall(g):
        """Светильник на стене: кронштейн и прямоугольный корпус с панелью (ряд ламп над дальней стеной)."""
        beam(g, "M_dark", "#2c3034", (0, 0.3, 0), (0, 0.3, 0.9), 0.06)
        put(g, "M_dark", "#3a3f45", (1.3, 0.14, 0.5), (0, 0.18, 0.9))
        box(g, "M_glow_lamp", "#fff", (1.15, 0.02, 0.36), (0, 0.17, 0.9))

    define("lamp_wall", lamp_wall, bevel=0.0)

    def lamp_bay(g):
        """Подвесной светильник (под крышей, для вида изнутри)."""
        rod(g, "M_metal", "#2d3034", (0, 0.2, 0), (0, 2.0, 0), 0.01, 6)
        cyl(g, "M_dark", "#3a3e44", 0.4, 0.26, (0, 0.13, 0), r_top=0.2, segs=20)
        cyl(g, "M_glow_lamp", "#fff", 0.34, 0.02, (0, 0.0, 0), segs=20)

    define("lamp_bay", lamp_bay, bevel=0.0)

    def column(g, h=11.0):
        """Колонна: двутавр с полками, «зебра» на 1,5 м, опорная плита."""
        put(g, "M_dark", "#3a3f44", (0.7, 0.04, 0.7), (0, 0, 0))
        for sz in (-1, 1):
            put(g, "M_paint", "#6b7279", (0.5, h, 0.04), (0, 0.04, sz * 0.23))
        put(g, "M_paint", "#646b72", (0.04, h, 0.42), (0, 0.04, 0))
        for sz in (-1, 1):
            put(g, "M_hazard", "#ffffff", (0.52, 1.5, 0.05), (0, 0.04, sz * 0.235), uv_scale=(2, 2))
        put(g, "M_hazard", "#ffffff", (0.05, 1.5, 0.42), (0, 0.04, 0), uv_scale=(2, 2))

    define("column", column, bevel=0.0)

    def fire_cab(g):
        put(g, "M_paint", "#c3261f", (0.6, 0.8, 0.22), (0, 1.1, 0))
        box(g, "M_glow_window", "#fff", (0.3, 0.3, 0.01), (0, 1.55, 0.115))
        put(g, "M_paint", "#c3261f", (0.18, 0.5, 0.18), (0.55, 0, 0.05))

    define("fire_cab", fire_cab, bevel=0.008)

    def epanel(g):
        put(g, "M_paint", "#d9dcdf", (1.2, 1.4, 0.3), (0, 1.2, 0))
        box(g, "M_dark", "#2b2e33", (0.01, 1.2, 0.01), (0, 1.9, 0.155))
        put(g, "M_paint", "#bfc3c7", (0.8, 1.0, 0.26), (1.5, 1.4, 0))
        rod(g, "M_dark", "#3a3f44", (0, 2.6, 0), (0, 5.2, 0), 0.05, 8)

    define("epanel", epanel, bevel=0.01)

    def machine_white(g, w=3.6, h=1.6, d=2.6):
        put(g, "M_paint", WHITE, (w, h, d), (0, 0, 0))
        put(g, "M_paint", "#f3f4f5", (w + 0.06, 0.06, d + 0.06), (0, h, 0))
        box(g, "M_dark", "#2c3035", (1.2, 0.6, 0.01), (0, 1.0, d / 2 + 0.005))
        box(g, "M_glow_screen", "#fff", (0.4, 0.25, 0.012), (-0.25, 1.05, d / 2 + 0.01))
        box(g, "M_grill", "#c8ccd0", (w * 0.7, 0.3, 0.01), (0, 0.35, d / 2 + 0.005))

    define("machine_white", machine_white, bevel=0.015)

    def enclosure(g):
        """Кожух станка в ячейке: белый корпус со смотровым окном и козырьком."""
        put(g, "M_paint", "#dfe2e5", (1.1, 1.9, 1.3), (0, 0, 0))
        box(g, "M_dark", "#30353a", (0.01, 0.7, 0.8), (0.555, 1.2, 0))
        box(g, "M_paint", "#c9cdd1", (1.2, 0.08, 1.4), (0, 1.94, 0))
        box(g, "M_glow_green", "#fff", (0.02, 0.05, 0.05), (0.56, 1.7, 0.45))

    define("enclosure", enclosure, bevel=0.012)

    def cell_table(g, w=5.9, d=6.4):
        """Большой кожух между ячейками (белая «крыша» на референсе)."""
        put(g, "M_paint", "#cdd1d5", (w, 0.9, d), (0, 0, 0))
        put(g, "M_paint", "#e6e8ea", (w - 0.3, 1.3, d - 0.3), (0, 0.9, 0))
        put(g, "M_paint", "#f1f2f3", (w, 0.08, d), (0, 2.2, 0))
        box(g, "M_dark", "#2a2e33", (0.5, 0.012, 0.3), (w * 0.2, 2.29, d * 0.15))
        box(g, "M_glow_green", "#fff", (0.12, 0.014, 0.12), (w * 0.2, 2.295, d * 0.15))
        for sx in (-1, 1):
            box(g, "M_dark", "#2f3438", (0.01, 0.7, d * 0.6), (sx * (w / 2 - 0.15), 1.5, 0))

    define("cell_table", cell_table, bevel=0.015)


def define_all():
    define_robot()
    define_stock()
    define_misc()
