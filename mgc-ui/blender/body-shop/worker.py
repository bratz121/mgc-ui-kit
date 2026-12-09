"""Оператор цеха по отдельным звеньям существующего рига. Лицо направлено по +Z."""

import math

from core import B, _quad, box, cyl, define, hexcol, rod


CLOTH = "#dcdee1"
TROUSERS = "#343e4a"
DARK = "#37424a"
VEST = "#b9c744"
TAPE = "#c5cfcd"
SKIN = "#f4e3d8"


def tailored(g, mat, sections, color, accents=None, segments=12, exponent=.79):
    """Замкнутый кожух по горизонтальным сечениям: y, полуширина, полуглубина, смещение по z."""
    rings = []
    for y, width, depth, center in sections:
        ring = []
        for i in range(segments):
            angle = math.tau * i / segments
            x, z = math.cos(angle), math.sin(angle)
            ring.append(g.p(width * math.copysign(abs(x) ** exponent, x), y,
                            center + depth * math.copysign(abs(z) ** exponent, z)))
        rings.append(ring)
    builder = B(mat)
    base = hexcol(color)
    uv = [(0, 0)] * 4
    for row, (lower, upper) in enumerate(zip(rings, rings[1:])):
        center = g.p(0, 0, (sections[row][3] + sections[row + 1][3]) / 2)
        for i in range(segments):
            j = (i + 1) % segments
            direction = (lower[i] + lower[j]) / 2 - center
            direction[1] = 0
            tint = hexcol(accents(row, i)) if accents else base
            _quad(builder, lower[i], lower[j], upper[j], upper[i], direction, uv, tint, smooth=True)
    builder.face(rings[0], [(0, 0)] * segments, base)
    builder.face(rings[-1][::-1], [(0, 0)] * segments, base)


def hips(g):
    tailored(g, "M_matte", [(-.085, .108, .073, 0), (-.045, .161, .107, 0),
                             (.038, .163, .108, .002), (.099, .143, .095, .005)], TROUSERS)


def torso(g):
    tailored(g, "M_worker_jacket", [(-.027, .134, .090, 0), (.027, .154, .107, 0),
                                     (.20, .147, .11, -.002), (.37, .168, .122, 0),
                                     (.48, .197, .108, -.004), (.525, .186, .094, -.004),
                                     (.569, .103, .071, 0)], CLOTH)
    # Полосы лежат на той же сетке, что ткань жилета, и повторяют его силуэт.
    def vest_color(row, panel):
        if row in (2, 4):
            return TAPE
        if row >= 5 and panel in (2, 3, 8, 9):
            return TAPE
        return VEST

    tailored(g, "M_worker_vest", [(.077, .159, .117, 0), (.13, .156, .119, 0),
                                   (.165, .157, .121, 0), (.206, .158, .124, 0),
                                   (.315, .167, .130, 0), (.356, .173, .132, 0),
                                   (.427, .191, .128, -.003), (.48, .203, .113, -.003),
                                   (.514, .189, .103, -.005)], VEST, vest_color)
    box(g, "M_dark", "#4b5a56", (.014, .391, .008), (0, .292, .128))
    box(g, "M_worker_vest", "#a9b749", (.091, .105, .017), (-.089, .29, .125))
    box(g, "M_dark", "#64704c", (.089, .013, .013), (-.089, .333, .137))
    box(g, "M_plastic", "#dce3db", (.057, .046, .01), (.085, .406, .126))
    box(g, "M_dark", "#68767e", (.041, .007, .004), (.085, .396, .132))
    tailored(g, "M_dark", [(.534, .075, .057, 0), (.574, .071, .055, 0),
                            (.604, .059, .048, .004)], "#52606a")


def thigh(g):
    tailored(g, "M_matte", [(-.46, .062, .069, .003), (-.41, .072, .077, .007),
                             (-.224, .078, .083, .002), (-.105, .086, .091, -.004),
                             (-.035, .085, .087, -.005), (.028, .065, .065, -.001)], TROUSERS)


def shank(g):
    tailored(g, "M_matte", [(-.365, .048, .051, -.003), (-.306, .051, .059, -.004),
                             (-.186, .061, .072, -.013), (-.091, .069, .076, -.01),
                             (-.021, .063, .068, .003), (.027, .053, .059, .005)], TROUSERS)


def boot(g):
    tailored(g, "M_rubber", [(-.087, .062, .122, .041), (-.07, .065, .125, .042),
                              (-.054, .061, .121, .041)], "#25292d", exponent=.67)
    tailored(g, "M_dark", [(-.055, .061, .121, .041), (-.027, .061, .117, .038),
                            (-.006, .058, .097, .019), (.022, .051, .072, -.002),
                            (.066, .051, .058, -.008)], "#3a3f44", exponent=.69)
    for z, y in ((.04, .011), (.067, .001), (.091, -.009)):
        box(g, "M_rubber", "#242a2d", (.073, .006, .008), (0, y, z))


def sleeve(g):
    tailored(g, "M_worker_jacket", [(-.306, .048, .053, 0), (-.249, .055, .061, -.001),
                                     (-.122, .064, .068, 0), (-.022, .069, .072, 0),
                                     (.042, .056, .054, -.003)], CLOTH)


def forearm(g):
    tailored(g, "M_worker_jacket", [(-.233, .040, .045, 0), (-.168, .05, .051, 0),
                                     (-.079, .055, .056, 0), (.016, .047, .053, 0)], CLOTH)
    tailored(g, "M_worker_vest", [(-.199, .043, .048, 0), (-.174, .047, .051, 0)], TAPE)
    tailored(g, "M_rubber", [(-.265, .041, .042, 0), (-.228, .045, .046, 0)], "#3c454b")
    tailored(g, "M_dark", [(-.344, .029, .028, .017), (-.323, .041, .040, .012),
                            (-.282, .042, .042, .007), (-.256, .034, .036, .004)], DARK)
    rod(g, "M_dark", "#4c565d", (-.029, -.283, .027), (-.039, -.313, .044), .018, 8)


def head(g):
    tailored(g, "M_worker_skin", [(-.039, .042, .041, 0), (.049, .045, .043, .001)], SKIN)
    tailored(g, "M_worker_skin", [(.045, .047, .052, .014), (.067, .062, .062, .013),
                                   (.111, .078, .073, .008), (.162, .086, .080, -.001),
                                   (.207, .083, .079, -.007), (.235, .066, .065, -.01),
                                   (.25, .040, .042, -.012)], SKIN, exponent=.89)
    for x in (-.084, .084):
        cyl(g, "M_worker_skin", SKIN, .019, .025, (x, .131, -.001), "x", segs=10)
    rod(g, "M_worker_skin", SKIN, (0, .153, .069), (0, .132, .091), .016, 10)
    rod(g, "M_dark", "#9d7663", (-.019, .096, .075), (.019, .096, .075), .003, 8)
    # Оправы защитных очков, с затемнёнными вставками и дужками до ушей.
    for x in (-.044, .044):
        box(g, "M_dark", "#343e48", (.065, .037, .017), (x, .168, .075))
        box(g, "M_plastic", "#6a828c", (.053, .027, .006), (x, .169, .085))
        rod(g, "M_dark", "#39434c", (x * 1.66, .167, .078), (x * 1.86, .159, -.014), .006, 6)
    box(g, "M_dark", "#414e56", (.022, .011, .013), (0, .17, .08))


def helmet(g):
    tailored(g, "M_worker_helmet", [(.195, .107, .114, .01), (.207, .109, .115, .01),
                                     (.232, .102, .097, -.007), (.262, .087, .086, -.009),
                                     (.29, .065, .069, -.009), (.305, .037, .043, -.009),
                                     (.31, .014, .019, -.009)], "#f0ede3", exponent=.8)
    tailored(g, "M_dark", [(.187, .097, .105, .007), (.195, .104, .11, .008)], "#565c5c")
    rod(g, "M_worker_helmet", "#dfdcd2", (0, .272, .075), (0, .305, -.072), .012, 8)
    for x in (-.101, .101):
        box(g, "M_dark", "#4c5459", (.015, .023, .034), (x, .2, -.025))


def define_worker():
    for model in (hips, torso, thigh, shank, boot, sleeve, forearm, head, helmet):
        define("worker_" + model.__name__, model, bevel=.002, kit=True)
