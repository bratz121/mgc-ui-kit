"""Штамповки, транспортные ложементы и изолятор участка кузовов."""

import math

from core import B, beam, box, cyl, hexcol, panel, put


def stock_stamp(g):
    """Гнутый лист с двумя поперечными рёбрами и отбортовкой для штабелирования."""
    stations = [(-.44, .30), (-.385, .455), (-.26, .49), (.26, .49), (.385, .455), (.44, .30)]
    profile = [(-1, .030), (-.88, .027), (-.71, .052), (-.54, .049), (-.39, .012),
               (.39, .012), (.54, .049), (.71, .052), (.88, .027), (1, .030)]
    top = [[g.p(x, h if abs(x) < .44 else .037, width * z) for z, h in profile] for x, width in stations]
    bottom = [[point - (0, .008, 0) for point in row] for row in top]
    builder = B("M_sheet")
    color = hexcol("#a2adb8")
    uv = [(0, 0)] * 4
    for i, row in enumerate(top[:-1]):
        next_row = top[i + 1]
        for j in range(len(row) - 1):
            builder.face([row[j], row[j + 1], next_row[j + 1], next_row[j]], uv, color)
            builder.face([bottom[i][j], bottom[i + 1][j], bottom[i + 1][j + 1], bottom[i][j + 1]], uv, color)
    for i in (0, -1):
        for a in range(len(profile) - 1):
            b = a + 1
            edge = [top[i][b], top[i][a], bottom[i][a], bottom[i][b]]
            builder.face(edge if i == 0 else edge[::-1], uv, color)
    for i in range(len(stations) - 1):
        for j in (0, -1):
            edge = [top[i][j], top[i + 1][j], bottom[i + 1][j], bottom[i][j]]
            builder.face(edge if j == 0 else edge[::-1], uv, color)


def panel_seats(g, top, color):
    """Опоры под края широкой детали, вне технологических окон."""
    for x in (-.49, .49):
        for z in (-.22, .22):
            put(g, "M_paint", color, (.19, .151, .146), (x, top - .173, z))
            box(g, "M_rubber", "#40474e", (.15, .023, .11), (x, top - .0115, z))
            for dx in (-.063, .063):
                cyl(g, "M_metal", "#a9b5bf", .013, .008, (x + dx, top - .019, z), segs=6)


def agv_panel_rack(g):
    """Ложемент крупной штамповки, размеры в системе шасси AGV."""
    frame = "#2f5982"
    put(g, "M_dark", "#4b545b", (1.03, .055, 1.31), (0, .38, 0))
    for z in (-.47, .47):
        box(g, "M_paint", frame, (1.50, .09, .084), (0, 1.031, z))
        for x in (-.398, .398):
            foot = (x, .435, z)
            head = (x * 1.35, 1.032, z)
            beam(g, "M_paint", frame, foot, head, .08, .08)
            put(g, "M_metal", "#838c95", (.16, .025, .14), foot)
    for x in (-.49, .49):
        box(g, "M_paint", frame, (.106, .075, .98), (x, 1.035, 0))
        beam(g, "M_dark", "#4b5a66", (x * .80, .49, -.43), (x, 1.009, .44), .039, .05)
    for x in (-.774, .774):
        box(g, "M_paint", "#315b85", (.075, .068, 1.23), (x, 1.07, 0))
        for z in (-.47, .47):
            put(g, "M_paint", "#c89c36", (.047, .14, .064), (x, 1.104, z))
    panel_seats(g, 1.239, "#b28c39")


def isolation_rack(g):
    """Красный контейнер с отдельной рамой под широкую деталь НОК."""
    frame = "#a83834"
    for x in (-.83, .83):
        for z in (-.73, .73):
            put(g, "M_paint", frame, (.067, .88, .068), (x, 0, z))
            put(g, "M_paint", "#7c2d2b", (.14, .09, .13), (x, 0, z))
        for y in (.16, .86):
            box(g, "M_paint", frame, (.052, .06, 1.46), (x, y, 0))
        panel(g, "M_wire", "#813e43", 1.44, .69, (x, .513, 0), math.pi / 2)
    for z in (-.73, .73):
        box(g, "M_paint", frame, (1.66, .067, .058), (0, .16, z))
    box(g, "M_paint", frame, (1.66, .065, .058), (0, .86, -.73))
    panel(g, "M_wire", "#813e43", 1.66, .68, (0, .515, -.73))
    box(g, "M_paint", frame, (1.66, .055, .061), (0, .49, .73))
    panel(g, "M_wire", "#813e43", 1.66, .30, (0, .336, .73))
    for x in (-.49, .49):
        for z in (-.51, .51):
            put(g, "M_dark", "#475057", (.092, .49, .09), (x, .16, z))
        box(g, "M_dark", "#535b63", (.104, .057, 1.11), (x, .623, 0))
    for z in (-.42, .42):
        box(g, "M_paint", "#903934", (1.67, .064, .052), (0, .145, z))
    box(g, "M_plastic", "#e0d4c2", (.24, .093, .015), (-.59, .493, .762))
    box(g, "M_dark", "#484045", (.132, .013, .003), (-.597, .504, .771))
    panel_seats(g, .819, "#9d7433")
