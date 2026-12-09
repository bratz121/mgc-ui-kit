"""Направляющие, каретка и кабельная цепь линейного привода роботов."""

import math

import numpy as np

from core import T, box, cyl, define, place, put

STEEL = "#758590"
FRAME = "#40586a"
GRAPHITE = "#303b45"
AMBER = "#dba519"


def define_rail_assets(rail):
    deck = rail["deck"]
    top = rail["top"]
    chain = rail["chain"]

    def carriage(g):
        put(g, "M_dark", GRAPHITE, (1.35, .067, 1.24), (0, top + .09, 0))
        put(g, "M_paint", FRAME, (1.26, .08, 1.28), (0, deck - .16, 0))
        put(g, "M_paint", FRAME, (1.57, .08, 1.54), (0, deck - .08, 0))
        box(g, "M_metal", STEEL, (1.58, .022, 1.55), (0, deck - .018, 0))
        for side in (-1, 1):
            x = side * rail["halfGauge"]
            box(g, "M_dark", GRAPHITE, (.17, .058, 1.12), (side * .793, deck - .048, 0))
            for z in (-.48, .48):
                put(g, "M_metal", STEEL, (.23, .102, .3), (x, top, z))
                for dz in (-.146, .146):
                    box(g, "M_dark", GRAPHITE, (.235, .09, .028), (x, top + .046, z + dz))
            for z in (-.712, .712):
                cyl(g, "M_metal", "#b4bec5", .033, .018, (side * .69, deck + .008, z), segs=6)
            for z in (-.38, -.19, 0, .19, .38):
                box(g, "M_paint", AMBER, (.012, .044, .079), (side * .88, deck - .048, z))
        # Корпус редуктора и ребристый серводвигатель рядом с зубчатой рейкой.
        put(g, "M_dark", GRAPHITE, (.29, .21, .29), (.74, top + .012, -.31))
        cyl(g, "M_metal", STEEL, .115, .35, (.88, top + .145, -.165), "z", segs=10)
        for z in (-.27, -.21, -.15, -.09, -.03):
            cyl(g, "M_dark", GRAPHITE, .121, .016, (.88, top + .145, z), "z", segs=10)
        put(g, "M_paint", FRAME, (.34, .082, .19), (chain["x"] - .15, deck - .055, 0))
        box(g, "M_metal", STEEL, (.27, .075, .085), (chain["x"], chain["lowY"] + 2 * chain["radius"], .004))

    def chain_link(g):
        pitch = chain["length"] / round(chain["length"] / chain["pitch"])
        for x in (-.096, .096):
            box(g, "M_dark", "#25313b", (.042, .08, pitch * .96), (x, 0, 0))
            cyl(g, "M_paint", "#647382", .029, .008, (x * 1.22, 0, 0), "x", segs=8)
        for y in (-.029, .029):
            box(g, "M_dark", GRAPHITE, (.17, .022, .066), (0, y, 0))

    def bumper(g):
        put(g, "M_paint", AMBER, (.33, .095, .43), (0, 0, 0))
        put(g, "M_paint", AMBER, (.24, .24, .14), (0, .09, -.104))
        box(g, "M_dark", GRAPHITE, (.18, .16, .08), (0, .236, -.002))
        for x in (-.112, .112):
            cyl(g, "M_metal", STEEL, .026, .019, (x, .103, .14), segs=6)

    def limit(g):
        put(g, "M_metal", STEEL, (.17, .035, .19), (0, 0, 0))
        put(g, "M_dark", GRAPHITE, (.09, .155, .11), (0, .035, 0))
        box(g, "M_paint", AMBER, (.072, .043, .1), (-.025, .181, 0))
        box(g, "M_paint", "#90c671", (.043, .015, .034), (0, .209, 0))

    define("rail_carriage", carriage, bevel=.008, kit=True)
    define("rail_chain_link", chain_link, bevel=0, kit=True)
    define("rail_end_stop", bumper, bevel=.008)
    define("rail_limit", limit, bevel=.004)


def build_rail_hardware(g, line):
    rail = line["rail"]
    x = line["robotX"]
    start, end = line["spine"]["z"]
    length = end - start
    center = (start + end) / 2
    rack = x + .805
    put(g, "M_dark", GRAPHITE, (.142, .052, length - .72), (rack, .132, center))
    for z in np.arange(start + .45, end - .4, .117):
        put(g, "M_metal", STEEL, (.115, .018, .061), (rack, .184, z))
    for z, yaw in ((start + .39, 0), (end - .39, math.pi)):
        for sign in (-1, 1):
            place("rail_end_stop", x + sign * rail["halfGauge"], .13, z, yaw)
    for home in line["robots"]:
        for sign in (-1, 1):
            place("rail_limit", x + .91, .079, home + sign * (rail["stroke"] + .68))
        chain = rail["chain"]
        chain_x = x + chain["x"]
        anchor = home + chain["anchor"]
        start = (anchor + home - rail["stroke"] + math.pi * chain["radius"] - chain["length"]) / 2 - chain["radius"] - .16
        mid = (start + anchor) / 2
        put(g, "M_paint", FRAME, (.32, .055, anchor - start), (chain_x, .058, mid))
        for sign in (-1, 1):
            put(g, "M_metal", "#596b77", (.029, .078, anchor - start), (chain_x + sign * .15, .083, mid))
        box(g, "M_metal", STEEL, (.28, .078, .094), (chain_x, chain["lowY"], anchor))
        for z in (start + .19, mid, anchor - .13):
            put(g, "M_dark", GRAPHITE, (.43, .04, .13), (chain_x, .025, z))


def preview_carriage(rail, x, z):
    place("rail_carriage", x, 0, z, coll="preview")
    chain = rail["chain"]
    fixed = z + chain["anchor"]
    radius = chain["radius"]
    low = chain["lowY"]
    arc = math.pi * radius
    fold = (fixed + z + arc - chain["length"]) / 2
    lower = fixed - fold
    count = round(chain["length"] / chain["pitch"])
    for i in range(count):
        s = (i + .5) * chain["length"] / count
        if s < lower:
            y, link_z, angle = low, fixed - s, math.pi
        elif s < lower + arc:
            t = (s - lower) / radius
            y, link_z, angle = low + radius * (1 - math.cos(t)), fold - radius * math.sin(t), math.pi + t
        else:
            y, link_z, angle = low + radius * 2, fold + s - lower - arc, 0
        c, s = math.cos(angle), math.sin(angle)
        rotation = np.array(((1, 0, 0, 0), (0, c, -s, 0), (0, s, c, 0), (0, 0, 0, 1)))
        place("rail_chain_link", 0, m=T(x + chain["x"], y, link_z) @ rotation, coll="preview")
