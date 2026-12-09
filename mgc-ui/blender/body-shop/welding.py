"""Литые звенья робота и штампованный кузовной узел. Координаты совпадают с шарнирами живой сцены."""

import math

import numpy as np

from core import B, _quad, box, cyl, hexcol, rod


ORANGE = "#d9530d"
GRAPHITE = "#353d46"
STEEL = "#a6afb8"
COPPER = "#c98a59"
RUBBER = "#222831"


def loft(g, axis, sections):
    """Литой кожух из скруглённых поперечных сечений (координата, смещение и два радиуса)."""
    b = B("M_robot_paint")
    color = hexcol(ORANGE)
    segments = 16
    rings = []
    for along, center, width, depth in sections:
        ring = []
        for i in range(segments):
            angle = 2 * math.pi * i / segments
            u = math.cos(angle)
            v = math.sin(angle)
            side = center + width * math.copysign(abs(u) ** 0.76, u)
            z = depth * math.copysign(abs(v) ** 0.76, v)
            ring.append(g.p(along, side, z) if axis == "x" else g.p(side, along, z))
        rings.append(ring)
    for row, (a, z) in enumerate(zip(rings, rings[1:])):
        center = (np.mean(a, axis=0) + np.mean(z, axis=0)) / 2
        u0, u1 = sections[row][0] * 2, sections[row + 1][0] * 2
        for i in range(segments):
            j = (i + 1) % segments
            face = (a[i], a[j], z[j], z[i])
            v0, v1 = i / segments, (i + 1) / segments
            uv = [(u0, v0), (u0, v1), (u1, v1), (u1, v0)]
            _quad(b, *face, np.mean(face, axis=0) - center, uv, color, smooth=True)
    for i, ring in enumerate((rings[0], rings[-1])):
        # Обход кольца обращён вдоль +X для X и вдоль −Y для Y.
        flip = (i == 0) if axis == "x" else (i == 1)
        b.face(ring[::-1] if flip else ring, [(0, 0)] * segments, color)


def cable(g, path, radius, color=RUBBER, segments=8):
    points = [g.p(*point) for point in path]
    samples = []
    for i, (a, b) in enumerate(zip(points, points[1:])):
        prev = points[max(0, i - 1)]
        following = points[min(len(points) - 1, i + 2)]
        for t in (0, .25, .5, .75):
            samples.append(a + .5 * t * ((b - prev) + t * (2 * prev - 5 * a + 4 * b - following
                           + t * (following - prev + 3 * (a - b)))))
    samples.append(points[-1])
    rings = []
    for i, center in enumerate(samples):
        tangent = samples[min(i + 1, len(samples) - 1)] - samples[max(i - 1, 0)]
        tangent /= np.linalg.norm(tangent)
        ref = (0, 0, 1) if abs(tangent[2]) < .9 else (0, 1, 0)
        right = np.cross(tangent, ref)
        right /= np.linalg.norm(right)
        up = np.cross(tangent, right)
        ring = [center + radius * (math.cos(j * math.tau / segments) * right + math.sin(j * math.tau / segments) * up)
                for j in range(segments)]
        rings.append(ring)
    builder = B("M_rubber")
    color = hexcol(color)
    uv = [(0, 0), (1, 0), (1, 1), (0, 1)]
    for i, (a, b) in enumerate(zip(rings, rings[1:])):
        center = (samples[i] + samples[i + 1]) / 2
        for j in range(segments):
            following = (j + 1) % segments
            face = (a[j], a[following], b[following], b[j])
            _quad(builder, *face, np.mean(face, axis=0) - center, uv, color, smooth=True)


def flanged_motor(g, x, y, z, direction, radius):
    cyl(g, "M_dark", GRAPHITE, radius, 0.145, (x, y, z), "z", segs=20)
    cyl(g, "M_metal", STEEL, radius * 0.83, 0.036, (x, y, z + direction * 0.083), "z", segs=18)
    cyl(g, "M_dark", GRAPHITE, radius * 0.39, 0.032, (x, y, z + direction * 0.112), "z", segs=12)


def shoulder(g):
    loft(g, "y", [(-0.15, 0.02, .12, .13), (0.03, .015, .225, .21), (.24, -.01, .195, .17),
                  (.62, -.04, .155, .14), (.98, -.015, .13, .13), (1.19, 0, .185, .19),
                  (1.36, 0, .12, .12)])
    cyl(g, "M_robot_paint", ORANGE, .236, .48, (0, .03, 0), "z", segs=22)
    cyl(g, "M_robot_paint", ORANGE, .174, .37, (0, 1.24, 0), "z", segs=20)
    flanged_motor(g, 0, .03, -.29, -1, .16)
    flanged_motor(g, 0, 1.24, .20, 1, .117)
    rod(g, "M_dark", GRAPHITE, (-.21, .08, .21), (-.18, .66, .21), .077, 14)
    rod(g, "M_metal", STEEL, (-.18, .66, .21), (-.09, 1.08, .21), .033, 12)


def forearm(g):
    loft(g, "x", [(-.32, .09, .12, .14), (-.11, .13, .219, .215), (.17, .14, .213, .19),
                  (.4, .125, .154, .15), (.84, .1, .112, .11), (1.05, .1, .103, .096),
                  (1.20, .1, .09, .1)])
    cyl(g, "M_metal", STEEL, .115, .085, (1.14, .1, 0), "x", segs=20)
    box(g, "M_dark", GRAPHITE, (.21, .28, .34), (-.35, .11, 0))
    cable(g, [(-.35, .25, .16), (-.16, .37, .13), (.17, .37, .12), (.55, .28, .12),
              (.94, .24, .10), (1.12, .19, .09)], .025)


def weld_gun(g):
    cyl(g, "M_robot_paint", ORANGE, .109, .272, (0, 0, 0), "z", segs=20)
    cyl(g, "M_metal", STEEL, .088, .09, (0, -.13, 0), segs=18)
    box(g, "M_dark", GRAPHITE, (.31, .19, .215), (-.02, -.24, 0))
    box(g, "M_metal", STEEL, (.10, .36, .12), (-.16, -.47, 0))
    rod(g, "M_metal", STEEL, (-.162, -.638, 0), (-.071, -.717, 0), .048, 12)
    rod(g, "M_metal", STEEL, (-.071, -.717, 0), (.080, -.717, 0), .042, 12)
    cyl(g, "M_metal", COPPER, .028, .05, (.08, -.701, 0), segs=12)
    box(g, "M_robot_paint", ORANGE, (.115, .185, .13), (.059, -.406, 0))
    cyl(g, "M_metal", STEEL, .052, .08, (.08, -.536, 0), segs=14)
    cyl(g, "M_metal", COPPER, .027, .08, (.08, -.595, 0), segs=12)
    cable(g, [(-.08, .124, .106), (-.19, -.03, .152), (-.2, -.16, .15), (-.12, -.255, .102)], .023)


def fasteners(g, x, y, z, radius, count=6):
    for i in range(count):
        a = i * 2 * math.pi / count
        cyl(g, "M_metal", STEEL, .015, .017, (x + radius * math.cos(a), y + radius * math.sin(a), z), "z", segs=6)


def shoulder_detail(g):
    fasteners(g, 0, .03, -.393, .102)
    fasteners(g, 0, 1.24, .305, .074)
    cable(g, [(-.05, .1, -.239), (-.18, .3, -.229), (-.167, .62, -.192),
              (-.143, .91, -.203), (-.068, 1.155, -.227), (.08, 1.23, -.22)], .035)
    for y in (.37, .79):
        box(g, "M_dark", GRAPHITE, (.08, .047, .093), (-.147, y, -.174))


def forearm_detail(g):
    for y in (.016, .074, .132, .19):
        box(g, "M_metal", STEEL, (.031, .018, .27), (-.471, y, 0))
    box(g, "M_plastic", "#e7e5d6", (.205, .075, .006), (.3, .128, .166))
    for x, width in ((.224, .018), (.253, .012), (.308, .03), (.366, .021)):
        box(g, "M_dark", GRAPHITE, (width, .032, .006), (x, .128, .17))
    fasteners(g, -.065, .135, -.224, .112)


def gun_detail(g):
    for x in (-.11, .079):
        cyl(g, "M_metal", STEEL, .03, .039, (x, -.257, .122), "z", segs=12)
        cyl(g, "M_metal", COPPER, .026, .019, (x, -.257, .145), "z", segs=12)
    cable(g, [(.12, -.09, .13), (.153, -.18, .18), (.072, -.252, .156)], .016)


def stamped_panel(g):
    """Штамповка 1×1 м с плоскими площадками, тремя рёбрами и сквозными окнами."""
    xs = [-.50, -.48, -.405, -.30, -.15, 0, .15, .30, .405, .48, .50]
    widths = [.34, .40, .49, .49, .48, .46, .48, .49, .49, .40, .34]
    # Профиль поперёк рёбер: широкие плоские площадки и узкие скруглённые переходы.
    profile = [(-1, 1.014), (-.94, 1.014), (-.88, 1.008), (-.84, 1.0), (-.81, .998)]
    for z in (-.68, 0, .68):
        profile.extend((z + offset, y) for offset, y in (
            (-.12, .998), (-.085, 1.0), (-.062, 1.018), (-.041, 1.028),
            (.041, 1.028), (.062, 1.018), (.085, 1.0), (.12, .998),
        ))
    profile.extend([(.81, .998), (.84, 1.), (.88, 1.008), (.94, 1.014), (1, 1.014)])
    profile.extend((z, .998) for z in (-.47, -.25, .25, .47))
    profile.sort()
    b = B("M_sheet")
    color = hexcol("#a8b2bc")
    def point(index, bottom=False):
        i, j = index
        z, height = profile[j]
        # Рёбра сходят на нет у боковой отбортовки.
        blend = min(1., (0.50 - abs(xs[i])) / .095)
        edge = 1.014 if i in (0, len(xs) - 1) else 1.007
        y = edge + (height - edge) * blend
        return g.p(xs[i], y - (.009 if bottom else 0), widths[i] * z)

    def surface_uv(index):
        i, j = index
        return (xs[i] + .5, widths[i] * profile[j][0] + .5)

    edges = {}
    for i in range(len(xs) - 1):
        for j in range(len(profile) - 1):
            z = (profile[j][0] + profile[j + 1][0]) / 2
            if 3 <= i < 7 and .25 < abs(z) < .47:
                continue
            corners = [(i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j)]
            uv = [surface_uv(c) for c in corners]
            b.face([point(c) for c in corners], uv, color, smooth=True)
            b.face([point(c, True) for c in corners[::-1]], uv[::-1], color, smooth=True)
            for a, z in zip(corners, corners[1:] + corners[:1]):
                key = tuple(sorted((a, z)))
                if key in edges:
                    del edges[key]
                else:
                    edges[key] = (a, z)
    for a, z in edges.values():
        uv = [surface_uv(c) for c in (z, a, a, z)]
        b.face([point(z), point(a), point(a, True), point(z, True)], uv, color)
    for x in (-.29, -.145, 0, .145, .29):
        for z in (-.076, .076):
            cyl(g, "M_dark", "#666e75", .009, .001, (x, .998, z), segs=8)
