"""Бесшовные карты шероховатости производственных покрытий. UV ассетов — в метрах."""

import numpy as np


SIZE = 128


def periodic_noise(rng, u_cells, v_cells):
    lattice = rng.uniform(-1, 1, (v_cells, u_cells))
    u = np.arange(SIZE) * u_cells / SIZE
    v = np.arange(SIZE) * v_cells / SIZE
    iu, iv = u.astype(int), v.astype(int)
    fu, fv = u - iu, v - iv
    fu = fu * fu * (3 - 2 * fu)
    fv = fv * fv * (3 - 2 * fv)
    strips = (1 - fu) * lattice[:, iu] + fu * lattice[:, (iu + 1) % u_cells]
    return (1 - fv[:, None]) * strips[iv] + fv[:, None] * strips[(iv + 1) % v_cells]


def finish_maps(save_png):
    """G — шероховатость, B — металличность в формате glTF."""
    rng = np.random.default_rng(42)
    stipple = periodic_noise(rng, 55, 55)
    cloud = periodic_noise(rng, 8, 9)
    fine = periodic_noise(rng, 24, 25)
    brush = periodic_noise(rng, 55, 4)
    long_marks = periodic_noise(rng, 37, 2)

    def packed(name, rough, metal):
        image = np.ones((SIZE, SIZE, 4), dtype=np.float32)
        image[..., 1] = rough
        image[..., 2] = metal
        return save_png(name + ".png", image, colorspace="Non-Color")

    def tint(name, tone):
        image = np.ones((SIZE, SIZE, 4), dtype=np.float32)
        image[..., :3] = np.clip(tone, .82, 1)[..., None]
        return save_png(name + ".png", image)

    return {
        "powder_paint": packed("powder_paint", .54 + .045 * cloud + .066 * stipple, 0),
        "robot_enamel": packed("robot_enamel", .35 + .075 * cloud + .063 * stipple, 0),
        "galvanized_steel": packed("galvanized_steel", .36 + .096 * cloud + .043 * fine, .88),
        "stamped_steel": packed("stamped_steel", .43 + .062 * brush + .05 * fine, .82),
        "rail_running_face": packed("rail_running_face", .24 + .079 * long_marks + .052 * brush, .96),
        "powder_tone": tint("powder_tone", .966 + .034 * cloud + .033 * fine),
        "enamel_tone": tint("enamel_tone", .978 + .026 * cloud + .021 * stipple),
        "zinc_tone": tint("zinc_tone", .959 + .066 * fine + .035 * cloud),
    }
