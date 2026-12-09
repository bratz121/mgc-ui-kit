"""Повторяемые инженерные модули зала. Плоскость стены — Z=0, проход цеха — +Z."""

import math

from core import beam, box, cyl, define, panel, put, rod


BAY = 10
ZINC = "#8898a4"
FRAME = "#58626b"
BLUE_AIR = "#2c6592"
WARM = "#be9350"


def ladder_tray(g):
    """Лестничный кабельный лоток на настенных консолях."""
    for z in (.72, 1.21):
        box(g, "M_metal", ZINC, (BAY - .03, .14, .045), (0, 5.18, z))
        for x in (-4.65, 4.65):
            box(g, "M_metal", "#9aa7ad", (.34, .089, .058), (x, 5.177, z))
    for i in range(20):
        box(g, "M_metal", FRAME, (.057, .044, .51), (-4.75 + .5 * i, 5.134, .965))
    for z, color, radius in ((.805, "#303942", .039), (.91, "#46505a", .039),
                              (1.01, "#594748", .045), (1.105, "#334d5c", .044)):
        cyl(g, "M_rubber", color, radius, BAY, (0, 5.207, z), "x", segs=8)
    for x in (-3.75, -1.25, 1.25, 3.75):
        box(g, "M_dark", FRAME, (.14, .41, .085), (x, 5.075, .19))
        beam(g, "M_metal", ZINC, (x, 5.10, .24), (x, 5.10, 1.30), .071, .07)
        beam(g, "M_metal", FRAME, (x, 4.91, .23), (x, 5.066, .958), .05, .06)


def overhead_services(g):
    """Воздуховод с отводами и две трубные магистрали с фланцами."""
    box(g, "M_metal", "#8d9ba4", (BAY - .012, .54, .62), (0, 7.19, .96))
    for x in (-4.88, 0, 4.88):
        box(g, "M_metal", "#a3afb4", (.09, .586, .669), (x, 7.19, .96))
    for x in (-2.5, 2.5):
        box(g, "M_dark", FRAME, (.095, .65, .063), (x, 7.08, .177))
        beam(g, "M_metal", ZINC, (x, 6.90, .208), (x, 6.90, 1.35), .063, .056)
        beam(g, "M_metal", FRAME, (x, 6.69, .208), (x, 6.88, .98), .048)
        box(g, "M_metal", "#929da2", (.66, .32, .188), (x + .52, 7.19, 1.34))
        box(g, "M_dark", "#4b5a65", (.57, .235, .02), (x + .52, 7.19, 1.447))
        for i in range(4):
            box(g, "M_metal", "#7d8c96", (.57, .021, .036), (x + .52, 7.11 + .053 * i, 1.454))
    for y, z, radius, color in ((6.04, .82, .084, BLUE_AIR), (6.42, .90, .059, "#a9b5b8")):
        cyl(g, "M_paint", color, radius, BAY, (0, y, z), "x", segs=12)
        for x in (-4.77, -2.52, 2.52, 4.77):
            cyl(g, "M_metal", ZINC, radius + .024, .077, (x, y, z), "x", segs=10)
        for x in (-2.52, 2.52):
            box(g, "M_dark", FRAME, (.081, .198, .054), (x, y - .11, .154))
            beam(g, "M_metal", FRAME, (x, y - radius - .015, .18), (x, y - radius - .015, z + .08), .052)


def electric_drop(g):
    """Спуск от лотка к существующему электрощиту на полу."""
    for x, color in ((-.104, "#42515e"), (.017, "#2c3a45"), (.131, "#38434f")):
        rod(g, "M_dark", color, (x, 2.56, .38), (x, 3.89, .38), .028, 8)
        rod(g, "M_dark", color, (x, 3.89, .38), (x, 4.40, .38), .031, 8)
        rod(g, "M_dark", color, (x, 4.68, .47), (x, 5.18, .79), .028, 8)
    for y in (2.79, 3.62):
        box(g, "M_metal", ZINC, (.42, .071, .099), (.011, y, .37))
        beam(g, "M_dark", FRAME, (.02, y, .13), (.02, y, .35), .061)
    box(g, "M_dark", FRAME, (.426, .39, .216), (.01, 4.549, .416))
    box(g, "M_paint", "#8f9699", (.382, .341, .028), (.01, 4.549, .531))
    for x in (-.123, .135):
        box(g, "M_metal", ZINC, (.027, .048, .014), (x, 4.656, .553))


def pneumatic_drop(g):
    """Отвод воздуха со станцией подготовки на высоте обслуживания."""
    cyl(g, "M_paint", BLUE_AIR, .119, .181, (0, 6.04, .82), "x", segs=12)
    angles = [i * math.pi / 8 for i in range(5)]
    turns = [(0, 5.68 - .09 * math.sin(t), .73 + .09 * math.cos(t)) for t in angles]
    turns += [(0, 5.50 + .09 * math.cos(t), .42 - .09 * math.sin(t)) for t in angles]
    pipe = [(0, 5.978, .82), *turns, (0, 1.85, .33)]
    for a, b in zip(pipe, pipe[1:]):
        rod(g, "M_paint", BLUE_AIR, a, b, .051)
    for y in (2.31, 3.91, 4.91, 5.40):
        cyl(g, "M_metal", ZINC, .069, .055, (0, y, .33), segs=10)
    box(g, "M_dark", FRAME, (.58, .48, .083), (0, 1.56, .248))
    box(g, "M_metal", "#9ba6ac", (.42, .14, .16), (.014, 1.76, .35))
    for x in (-.126, .12):
        cyl(g, "M_dark", "#485760", .064, .221, (x, 1.60, .392), segs=12)
        cyl(g, "M_metal", ZINC, .072, .06, (x, 1.726, .392), segs=12)
        cyl(g, "M_metal", WARM, .025, .049, (x, 1.463, .392), segs=10)
    cyl(g, "M_dark", "#374450", .085, .047, (.148, 1.847, .471), "z", segs=14)
    cyl(g, "M_plastic", "#e0e5df", .068, .013, (.148, 1.847, .499), "z", segs=14)
    rod(g, "M_dark", "#46535a", (.149, 1.846, .507), (.179, 1.870, .507), .006, 6)
    cyl(g, "M_metal", WARM, .044, .081, (0, 2.02, .33), segs=10)
    box(g, "M_paint", "#ae4337", (.172, .029, .042), (.044, 2.021, .39))
    panel(g, "M_plastic", "#c5d3d5", .23, .076, (-.141, 2.246, .254))
    box(g, "M_paint", BLUE_AIR, (.147, .021, .005), (-.141, 2.247, .258))


def sectional_gate(g, width, height, feed=None):
    """Секционное полотно, направляющие, вал привода и пост управления."""
    put(g, "M_door", "#c5cbd0", (width, height, .132), (0, 0, .173))
    for side in (-1, 1):
        x = side * (width / 2 + .067)
        put(g, "M_dark", FRAME, (.166, height + .075, .233), (x, 0, .177))
        put(g, "M_metal", ZINC, (.048, height, .046), (x - side * .058, .026, .304))
        put(g, "M_hazard", "#ffffff", (.115, 1.29, .017), (x, .039, .301), uv_scale=(2, 1))
        cyl(g, "M_dark", "#444c51", .105, .028, (x + side * .205, .015, .46), segs=10)
        cyl(g, "M_paint", "#d4ab33", .072, 1.04, (x + side * .205, .54, .46), segs=12)
        for y in (.22, .89):
            cyl(g, "M_dark", "#353d42", .074, .11, (x + side * .205, y, .46), segs=12)
    box(g, "M_rubber", "#32393f", (width, .046, .073), (0, .025, .242))
    box(g, "M_metal", "#8a989f", (width + .34, .165, .208), (0, height + .065, .227))
    cyl(g, "M_dark", "#59646b", .095, width - .42, (0, height + .211, .34), "x", segs=12)
    engine_x = width / 2 - .23
    box(g, "M_paint", "#4a6074", (.385, .237, .284), (engine_x, height + .199, .347))
    cyl(g, "M_metal", "#a0a9ae", .09, .09, (engine_x + .221, height + .199, .347), "x", segs=12)
    controller_x = width / 2 + .56
    box(g, "M_dark", "#42505d", (.216, .31, .12), (controller_x, 1.47, .211))
    box(g, "M_paint", "#969e9d", (.171, .26, .02), (controller_x, 1.47, .28))
    for y, color in ((1.526, "#5c826a"), (1.435, "#ae5245")):
        cyl(g, "M_plastic", color, .033, .02, (controller_x, y, .306), "z", segs=10)
    rod(g, "M_dark", FRAME, (controller_x, 1.625, .19), (controller_x, height + .25, .19), .019, 8)
    if feed is not None:
        rod(g, "M_dark", FRAME, (controller_x, height + .25, .19), (controller_x, feed, .76), .019, 8)


def define_wall_services():
    define("wall_ladder_tray", ladder_tray, bevel=0)
    define("wall_overhead_services", overhead_services, bevel=0)
    define("wall_electric_drop", electric_drop, bevel=.006)
    define("wall_pneumatic_drop", pneumatic_drop, bevel=.004)
    define("sectional_gate", lambda g: sectional_gate(g, 5.0, 4.6, 5.18), bevel=.006)
    define("sectional_gate_front", lambda g: sectional_gate(g, 6.0, 6.0), bevel=.006)
