"""
Ассеты цеха по референсу: робот (по суставам — шаблон живой сцены), деталь на кондукторе, кондукторы, тара
(синие и красные сетчатые контейнеры, белые ящики, поддоны с листами, тележки, стеллаж), шкафы, колонны, светильники.
Локальные координаты: низ — y = 0; размеры — метры.
"""

import math

from core import B, G, beam, box, cyl, define, flat, hexcol, panel, put, rod
from logistics import agv_panel_rack, isolation_rack, stock_stamp
from welding import ORANGE as ROBOT_ORANGE
from welding import cable, forearm, forearm_detail, gun_detail, shoulder, shoulder_detail, stamped_panel, weld_gun
from worker import define_worker

ORANGE = "#f06a10"
YELLOW = "#f2c014"
BLUE = "#1d55c4"
BLUE_DARK = "#173f93"
RED = "#cf2f27"
STEEL = "#c3c8cd"
DARK = "#2f3337"
GREY = "#5b6168"
WHITE = "#e9ebed"


def chamfered_body(g, material, color, sections, corner):
    rings = []
    for y, w, d in sections:
        outline = [(w - corner, d), (w, d - corner), (w, corner - d), (w - corner, -d),
                   (corner - w, -d), (-w, corner - d), (-w, d - corner), (corner - w, d)]
        rings.append([g.p(x, y, z) for x, z in outline])
    builder = B(material)
    col = hexcol(color)
    uv = [(0, 0)] * 4
    for low, high in zip(rings, rings[1:]):
        for i in range(len(low)):
            j = (i + 1) % len(low)
            builder.face([low[i], low[j], high[j], high[i]], uv, col)
    builder.face(rings[0][::-1], uv * 2, col)
    builder.face(rings[-1], uv * 2, col)


# ───────────── робот (суставы — как ARM в src/showcase/body3d/shop.ts) ─────────────
# base: постамент; j1 на (0, 0.62, 0) — поворот колонны; j2 на (0.16, 0.56, 0) от j1 — плечо;
# j3 на (0, 1.24, 0) от j2 — локоть; j5 на (1.22, 0.1, 0) от j3 — кисть; горелка/клещи — на (0.08, −0.68, 0) от j5.


def robot_base(g):
    chamfered_body(g, "M_dark", "#353c43", [(0, .56, .55), (.06, .56, .55)], .095)
    chamfered_body(g, "M_paint", "#414952", [(.055, .39, .39), (.29, .39, .39), (.38, .32, .32)], .085)
    for sx in (-1, 1):
        for sz in (-1, 1):
            x, z = sx * .44, sz * .43
            cyl(g, "M_metal", "#88919a", .054, .015, (x, .068, z), segs=12)
            cyl(g, "M_metal", "#b3b9c0", .034, .043, (x, .094, z), segs=6)
            beam(g, "M_dark", "#414851", (sx * .44, .075, sz * .28), (sx * .30, .32, sz * .24), .055, .07)
    cyl(g, "M_metal", "#89929a", .362, .035, (0, .393, 0), segs=24)
    cyl(g, "M_robot_paint", ROBOT_ORANGE, .349, .135, (0, .478, 0), r_top=.302, segs=26)
    cyl(g, "M_metal", "#adb6bd", .315, .049, (0, .564, 0), segs=26)
    cyl(g, "M_rubber", "#212830", .306, .018, (0, .592, 0), segs=24)
    box(g, "M_dark", "#333a40", (.089, .18, .275), (-.376, .208, .005))
    box(g, "M_hazard", "#dfd8b8", (.004, .064, .14), (-.423, .233, -.03), uv_scale=(3, 3))
    cyl(g, "M_metal", STEEL, .044, .051, (-.432, .159, .075), "x", segs=10)
    cable(g, [(-.45, .16, .075), (-.53, .16, .074), (-.59, .12, .12),
              (-.576, .062, .27), (-.509, .045, .48)], .023)


def robot_j1(g):
    cyl(g, "M_metal", "#929ba3", .319, .034, (0, 0, 0), segs=26)
    cyl(g, "M_robot_paint", ROBOT_ORANGE, .326, .142, (0, .092, 0), segs=26)
    chamfered_body(G(.045, 0, 0, parent=g), "M_robot_paint", ROBOT_ORANGE,
                   [(.13, .29, .283), (.28, .294, .294), (.52, .23, .28)], .080)
    cyl(g, "M_robot_paint", ROBOT_ORANGE, .237, .64, (.16, .56, 0), "z", segs=24)
    for side in (-1, 1):
        cyl(g, "M_dark", "#414951", .144, .037, (.16, .56, side * .328), "z", segs=18)
        cyl(g, "M_metal", "#9ba6af", .115, .034, (.16, .56, side * .353), "z", segs=18)
        cyl(g, "M_dark", "#3b4249", .067, .015, (.16, .56, side * .374), "z", segs=12)
        motor_x = -.18
        cyl(g, "M_dark", "#3c444c", .116, .14, (motor_x, .29, side * .312), "z", segs=16)
        cyl(g, "M_metal", "#929da7", .089, .026, (motor_x, .29, side * .386), "z", segs=14)
    cable(g, [(-.27, .066, .18), (-.32, .17, .245), (-.305, .31, .323),
              (-.233, .416, .361), (-.114, .45, .35)], .024)


def define_robot():
    define("robot_base", robot_base, bevel=0.012, kit=True)
    define("robot_j1", robot_j1, bevel=0.015, kit=True)
    define("robot_j2", shoulder, bevel=0.012, kit=True)
    define("robot_j3", forearm, bevel=0.012, kit=True)
    define("robot_j5", weld_gun, bevel=0.008, kit=True)
    define("robot_j2_detail", shoulder_detail, bevel=0.004, kit=True)
    define("robot_j3_detail", forearm_detail, bevel=0.004, kit=True)
    define("robot_j5_detail", gun_detail, bevel=0.004, kit=True)
    define("part", stamped_panel, bevel=0.0016, kit=True)


def agv_drive(g):
    """Шасси AGV; площадка тары остаётся на y = 0.38, индикатор передаётся живой сцене."""
    chamfered_body(g, "M_dark", "#343b43", [(.077, .457, .748), (.22, .49, .79)], .091)
    chamfered_body(g, "M_rubber", "#252b32", [(.169, .483, .775), (.184, .557, .855),
                   (.238, .557, .855), (.254, .522, .816)], .106)
    chamfered_body(g, "M_paint", "#c5c6bd", [(.241, .537, .817), (.318, .537, .817),
                   (.364, .491, .774)], .098)
    chamfered_body(g, "M_dark", "#515961", [(.358, .481, .749), (.38, .481, .749)], .077)
    for side in (-1, 1):
        for z in (-.47, .47):
            cyl(g, "M_rubber", "#20252b", .111, .126, (side * .453, .115, z), "x", segs=18)
            cyl(g, "M_metal", "#818c96", .068, .025, (side * .516, .115, z), "x", segs=14)
            cyl(g, "M_dark", "#3f4952", .025, .014, (side * .532, .115, z), "x", segs=10)
        box(g, "M_dark", "#40474e", (.012, .073, .49), (side * .54, .276, -.04))
        for z in (-.20, -.14, -.08, -.02, .04, .10):
            box(g, "M_metal", "#747e87", (.009, .029, .023), (side * .548, .276, z))
        box(g, "M_paint", "#edaa27", (.016, .038, .18), (side * .545, .284, .628))
        for z in (-.80, .80):
            box(g, "M_dark", "#303b45", (.12, .06, .066), (side * .322, .282, z))
            box(g, "M_glow_amber", "#fff", (.061, .016, .008), (side * .322, .282, z * 1.047))
    box(g, "M_dark", "#293039", (.265, .085, .092), (0, .249, .818))
    box(g, "M_plastic", "#21404e", (.183, .039, .01), (0, .249, .867))
    box(g, "M_dark", "#333b43", (.25, .075, .05), (0, .273, -.813))
    for x in (-.067, .067):
        cyl(g, "M_metal", "#bd9058", .018, .013, (x, .27, -.842), "z", segs=10)
    cyl(g, "M_dark", "#323842", .078, .038, (.45, .388, .70), segs=12)
    cyl(g, "M_dark", "#343b43", .069, .017, (-.40, .37, .70), segs=12)
    cyl(g, "M_plastic", "#c83e25", .043, .035, (-.40, .392, .70), segs=12)


def line_panel(g):
    """Модуль шкафа управления; лицевая панель смотрит в +z."""
    chamfered_body(g, "M_dark", "#373e46", [(0, .445, .552), (.145, .445, .552)], .033)
    chamfered_body(g, "M_paint", "#315280", [(.144, .498, .577), (1.552, .498, .577)], .034)
    box(g, "M_paint", "#385784", (.995, .06, 1.18), (0, 1.573, 0))
    box(g, "M_dark", "#29394c", (.931, 1.375, .021), (0, .846, .572))
    box(g, "M_paint", "#365b90", (.875, 1.326, .035), (0, .849, .581))
    box(g, "M_dark", "#2c3640", (.049, .196, .037), (.342, .791, .609))
    box(g, "M_metal", "#9aa7ad", (.018, .112, .02), (.342, .792, .636))
    for y in (.378, 1.347):
        box(g, "M_metal", "#7d8a98", (.052, .076, .036), (-.427, y, .607))
    panel(g, "M_grill", "#657380", .54, .12, (-.041, .315, .602))
    panel(g, "M_grill", "#657380", .54, .12, (-.041, 1.389, .602))
    box(g, "M_plastic", "#d0d5d4", (.122, .041, .008), (-.277, 1.246, .604))
    box(g, "M_dark", "#263642", (.073, .012, .004), (-.277, 1.246, .61))


# ───────────── кондуктор (стол с прижимами; рычаги прижимов и деталь — в живой сцене) ─────────────


def clamp_body(g):
    """Корпус пневмоприжима. Ось рычага проходит через начало координат вдоль Z."""
    chamfered_body(g, "M_metal", "#838c95", [(-.43, .132, .106), (-.398, .132, .106)], .024)
    chamfered_body(G(-.022, 0, 0, parent=g), "M_dark", "#3b454d",
                   [(-.397, .076, .067), (-.169, .076, .067), (-.088, .062, .055)], .024)
    chamfered_body(G(-.031, 0, 0, parent=g), "M_paint", "#275586",
                   [(-.283, .091, .087), (-.057, .091, .087), (.006, .073, .073)], .023)
    for side in (-1, 1):
        z = side * .081
        box(g, "M_metal", "#8e9ba7", (.139, .154, .022), (-.051, -.169, z))
        cyl(g, "M_dark", "#35404a", .065, .038, (0, 0, z), "z", segs=16)
        cyl(g, "M_metal", "#a9b5bf", .043, .021, (0, 0, side * .106), "z", segs=16)
        cyl(g, "M_dark", "#48515a", .019, .011, (0, 0, side * .119), "z", segs=8)
        for x in (-.084, .084):
            cyl(g, "M_dark", "#4a535b", .021, .016, (x, -.391, side * .076), segs=6)
    for y, z, tint in ((-.139, -.039, "#344b62"), (-.214, .041, "#315d8a")):
        cyl(g, "M_metal", "#b58e50", .023, .039, (-.138, y, z), "x", segs=8)
        cable(g, [(-.155, y, z), (-.204, y, z), (-.226, y - .055, z),
                  (-.209, -.357, z), (-.161, -.418, z), (-.106, -.418, z)], .010, tint, segments=12)


def clamp_arm(g):
    """Стальной рычаг и регулируемый башмак. При закрытии башмак лежит на штамповке."""
    shape = [(-.049, -.03), (.051, -.052), (.228, -.065), (.335, -.168), (.413, -.168),
             (.413, -.103), (.29, .017), (.223, .042), (.055, .052), (-.040, .033)]
    builder = B("M_paint")
    color = hexcol("#396891")
    uv = [(0, 0)] * len(shape)
    for z in (-.044, .044):
        lo = [g.p(x, y, z - .012) for x, y in shape]
        hi = [g.p(x, y, z + .012) for x, y in shape]
        builder.face(lo[::-1], uv, color)
        builder.face(hi, uv, color)
        for i in range(len(shape)):
            j = (i + 1) % len(shape)
            builder.face([lo[i], lo[j], hi[j], hi[i]], uv[:4], color)
    box(g, "M_dark", "#505a63", (.19, .047, .069), (.15, .001, 0))
    cyl(g, "M_metal", "#84949f", .033, .119, (.116, .003, 0), "z", segs=12)
    cyl(g, "M_metal", "#a7adb3", .017, .095, (.385, -.15, 0), segs=10)
    for y in (-.135, -.174):
        cyl(g, "M_metal", "#b08d54", .029, .017, (.385, y, 0), segs=6)
    beam(g, "M_dark", "#464b4f", (.34, -.220, 0), (.435, -.2085, 0), .024, .100)


def fixture_asset(w, d, detailed=False):
    name = f"fixture_{round(w * 100)}_{round(d * 100)}" + ("_weld" if detailed else "")

    def fn(g):
        for sx in (-1, 1):
            for sz in (-1, 1):
                put(g, "M_dark", "#30353a", (0.14, 0.74, 0.14), (sx * (w / 2 - 0.12), 0.0, sz * (d / 2 - 0.12)))
                put(g, "M_dark", "#30353a", (0.26, 0.02, 0.26), (sx * (w / 2 - 0.12), 0, sz * (d / 2 - 0.12)))
        for sz in (-1, 1):
            put(g, "M_dark", "#30353a", (w - 0.2, 0.12, 0.12), (0, 0.18, sz * (d / 2 - 0.12)))
        put(g, "M_dark", "#30353a", (w, 0.06, d), (0, 0.74, 0))
        put(g, "M_metal", "#9aa2aa", (w - 0.04, 0.04, d - 0.04), (0, 0.8, 0))
        if detailed:
            for z in (-.62, 0, .62):
                box(g, "M_dark", "#434b53", (w - .30, .012, .032), (0, .846, z))
                for x in (-.74, -.47, .47, .74):
                    cyl(g, "M_dark", "#3f4750", .025, .014, (x, .851, z), segs=10)
            for x in (-.62, .62):
                for z in (-.43, .43):
                    put(g, "M_dark", "#414952", (.23, .068, .14), (x, .848, z))
                    cyl(g, "M_metal", "#7d8e9b", .046, .044, (x, .936, z), segs=12)
                    cyl(g, "M_metal", "#c5a774", .058, .012, (x, .954, z), segs=6)
                    cyl(g, "M_metal", "#a9b5bf", .043, .03, (x, .974, z), segs=12)
                    for dx in (-.065, .065):
                        cyl(g, "M_metal", STEEL, .018, .013, (x + dx, .921, z), segs=6)
        else:
            for sx in (-1, 1):
                for sz in (-1, 1):
                    put(g, "M_metal", "#8a9198", (0.16, 0.12, 0.16), (sx * w * 0.28, 0.84, sz * d * 0.28))
        for sx, sz in ((-0.32, -0.3), (0.32, 0.3), (0.0, -0.36)):
            cyl(g, "M_metal", "#c7a352", 0.03, 0.2, (sx * w, 0.94, sz * d), segs=8)
        for sx in (-1, 1):
            put(g, "M_paint", YELLOW, (0.1, 0.1, d * 0.5), (sx * w * 0.42, 0.84, 0))
        if detailed:
            z = -d / 2 + .053
            box(g, "M_dark", "#313e48", (.47, .128, .126), (0, .662, z))
            box(g, "M_paint", "#466b8a", (.427, .055, .019), (0, .702, z - .066))
            for x in (-.206, .206):
                cyl(g, "M_metal", STEEL, .017, .014, (x, .704, z - .078), "z", segs=6)
            for sx in (-1, 1):
                edge_x = sx * (w / 2 - .034)
                for sz in (-1, 1):
                    dest = sz * (d / 2 - .16)
                    box(g, "M_dark", "#49535c", (.075, .1, .075), (edge_x - sx * .035, .782, dest))
                    cyl(g, "M_metal", STEEL, .018, .036, (edge_x, .833, dest), segs=8)
                    x = sx * (.159 if sz == -1 else .053)
                    tube_y = .752 if sz == -1 else .696
                    bend_x = edge_x - sx * (.10 if sz == -1 else .004)
                    box(g, "M_metal", "#80909c", (.074, .089, .067), (x, .649, z - .063))
                    cyl(g, "M_metal", "#b38c53", .019, .032, (x, .722, z - .086), segs=8)
                    cable(g, [(x, .734, z - .086), (x + sx * .08, tube_y, z - .101),
                              (bend_x - sx * .16, tube_y, z - .094), (bend_x, tube_y, z + .016),
                              (edge_x, tube_y, dest - .10), (edge_x, .824, dest)], .0115,
                          "#4e7ca2" if sz == -1 else "#243e57", segments=8)
        else:
            put(g, "M_paint", "#1f5fb0", (0.32, 0.22, 0.14), (0, 0.5, d / 2 - 0.05))
            rod(g, "M_rubber", "#1b1d20", (-0.1, 0.72, d / 2 - 0.05), (-w / 2 + 0.2, 0.9, d / 2 - 0.2), 0.012, 6)
            rod(g, "M_rubber", "#1b1d20", (0.1, 0.72, d / 2 - 0.05), (w / 2 - 0.2, 0.9, d / 2 - 0.2), 0.012, 6)

    return define(name, fn, bevel=0.004 if detailed else 0.0)


# ───────────── тара ─────────────


def gbox(g, frame, mesh, w=1.4, d=1.2, h=0.95, loaded=False):
    """Сетчатый контейнер с вилочными проёмами и ложементом под штамповки."""
    for sx in (-1, 1):
        for sz in (-1, 1):
            put(g, "M_paint", frame, (0.07, h, 0.07), (sx * (w / 2 - 0.035), 0, sz * (d / 2 - 0.035)))
            put(g, "M_paint", frame, (0.14, 0.12, 0.14), (sx * (w / 2 - 0.07), 0, sz * (d / 2 - 0.07)))
    for x in (-w * .36, w * .36):
        box(g, "M_paint", frame, (.105, .07, d), (x, .143, 0))
    for z in (-d * .47, d * .47):
        box(g, "M_paint", frame, (w, .066, .068), (0, .14, z))
    for yy in (h - .03, h * .52):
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
    for x in (-.32, .32):
        box(g, "M_dark", "#4b565f", (.098, .052, d - .08), (x, .195, 0))
        for z in (-.40, .40):
            put(g, "M_paint", "#b48a3b", (.09, .068, .086), (x, .221, z))
    box(g, "M_dark", "#374450", (.232, .127, .018), (w * .28, h * .58, d / 2 + .009))
    box(g, "M_plastic", "#d4d8d1", (.202, .097, .006), (w * .28, h * .58, d / 2 + .02))
    for y in (h * .58 - .02, h * .58 + .012):
        box(g, "M_dark", "#60666b", (.14, .012, .003), (w * .28, y, d / 2 + .025))
    if loaded:
        for i in range(3):
            stock_stamp(G(0, .265 + i * .068, (i - 1) * .023, (i - 1) * .055, parent=g))


def pallet(g, w=1.2, d=1.0):
    for sz in (-0.4, 0, 0.4):
        put(g, "M_matte", "#9c7a4f", (w, 0.1, 0.12), (0, 0, sz * d))
    for i in range(7):
        put(g, "M_matte", "#b8955f", (0.13, 0.025, d), (-w / 2 + 0.065 + i * (w - 0.13) / 6, 0.1, 0))


def define_stock():
    # тары в цехе сотни штук: без фасок (тонкий профиль с фаской — сотни треугольников, а издалека он такой же)
    define("gbox_blue", lambda g: gbox(g, BLUE, "#2c62cc", loaded=True), bevel=0.0)
    define("gbox_blue_empty", lambda g: gbox(g, BLUE, "#2c62cc"), bevel=0.0, kit=True)
    define("gbox_red", lambda g: gbox(g, RED, "#863e43", h=0.8), bevel=0.0)
    define("gbox_grey", lambda g: gbox(g, "#cfd3d7", "#9aa0a6", h=1.0, loaded=True), bevel=0.0)
    define("agv_box", lambda g: gbox(G(0, .38, 0, parent=g), BLUE, "#2c5285", w=1, d=1.2, h=.8), bevel=0.0, kit=True)
    define("stock_stamp", stock_stamp, bevel=0.0, kit=True)
    define("isolation_rack", isolation_rack, bevel=.006)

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
        for x in (-.11, .11):
            box(g, "M_dark", "#59636a", (.038, .19, .038), (x, 1.94, .17))
        for x in (-.44, .44):
            for y in (1.35, 2.45):
                box(g, "M_dark", "#626d73", (.13, .15, .076), (x, y, -.173))
        box(g, "M_plastic", "#e7ddbe", (.094, .066, .006), (.36, 2.35, .158))
        box(g, "M_grill", "#a9b0b4", (.46, .116, .012), (1.5, 1.54, .133))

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
    define_worker()
    define("clamp_body", clamp_body, bevel=0.005, kit=True)
    define("clamp_arm", clamp_arm, bevel=0.004, kit=True)
    define("agv_drive", agv_drive, bevel=0.008, kit=True)
    define("agv_panel_rack", agv_panel_rack, bevel=.007, kit=True)
    define("line_panel", line_panel, bevel=0.006)
    define_stock()
    define_misc()
