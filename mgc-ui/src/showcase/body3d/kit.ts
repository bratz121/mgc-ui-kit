/*
 * Набор деталей цеха «Системы кузова»: общие формы (единичные куб, цилиндр, сфера, плоскость), материалы по виду
 * и холст-текстуры. Всё строится из одинаковых форм и материалов, отличающихся только цветом, — поэтому
 * plant3d/instancer.ts сводит тысячи деталей в пару десятков вызовов отрисовки.
 */
import * as THREE from "three"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"

export type Kind = "paint" | "metal" | "matte" | "rubber" | "glow" | "add" | "wire" | "curtain" | "hazard" | "clad" | "door"
type V3 = [number, number, number]

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, srgb = true) {
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  draw(c.getContext("2d")!)
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/*
 * Сегментов — минимум, при котором форма читается: деталей сотни (люди, прижимы, тележки), и на слабой видеокарте кадр
 * упирается в вершины, а не в пиксели. Скругление в 2 сегмента и капсула 3×8 с обзорной высоты не отличить от гладких.
 */
export function createKit() {
  const geo = {
    box: new THREE.BoxGeometry(1, 1, 1),
    cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16),
    cyl8: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
    sphere: new THREE.SphereGeometry(0.5, 12, 8),
    dome: new THREE.SphereGeometry(0.5, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2),
    plane: new THREE.PlaneGeometry(1, 1),
    /** Скруглённый куб: корпуса роботов, шкафы, кабины — без «картонных» рёбер. */
    rbox: new RoundedBoxGeometry(1, 1, 1, 2, 0.14),
    /** Капсула: руки, ноги и туловища людей, кабели. */
    capsule: new THREE.CapsuleGeometry(0.5, 1, 3, 8),
    cone: new THREE.CylinderGeometry(0.31, 0.5, 1, 16),
  }

  /* сетка ограждения: тонкая проволока ячейкой ~5 см на панели — полупрозрачная, без муара издалека */
  const wire = canvasTexture(512, 512, (ctx) => {
    ctx.clearRect(0, 0, 512, 512)
    ctx.strokeStyle = "rgba(255,255,255,0.95)"
    ctx.lineWidth = 2
    for (let i = 0; i <= 512; i += 16) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, 512)
      ctx.moveTo(0, i)
      ctx.lineTo(512, i)
      ctx.stroke()
    }
  })
  /* «зебра» на колоннах и отбойниках */
  const hazard = canvasTexture(128, 128, (ctx) => {
    ctx.fillStyle = "#f2c200"
    ctx.fillRect(0, 0, 128, 128)
    ctx.fillStyle = "#1b1b1b"
    for (let i = -128; i < 256; i += 48) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + 24, 0)
      ctx.lineTo(i + 24 + 128, 128)
      ctx.lineTo(i + 128, 128)
      ctx.fill()
    }
  })
  /* профлист стен: вертикальные рёбра */
  const clad = canvasTexture(512, 256, (ctx) => {
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, 512, 256)
    for (let i = 0; i < 512; i += 32) {
      const g = ctx.createLinearGradient(i, 0, i + 32, 0)
      g.addColorStop(0, "#d9dcdf")
      g.addColorStop(0.18, "#ffffff")
      g.addColorStop(0.5, "#eef0f2")
      g.addColorStop(0.82, "#c7cbcf")
      g.addColorStop(1, "#d9dcdf")
      ctx.fillStyle = g
      ctx.fillRect(i, 0, 32, 256)
    }
  })
  /* секционные ворота: горизонтальные ламели */
  const door = canvasTexture(256, 256, (ctx) => {
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, 256, 256)
    for (let y = 0; y < 256; y += 21) {
      ctx.fillStyle = "#b9bdc2"
      ctx.fillRect(0, y, 256, 3)
      ctx.fillStyle = "#f4f5f6"
      ctx.fillRect(0, y + 3, 256, 4)
    }
  })

  const cache = new Map<string, THREE.Material>()
  function mat(kind: Kind, color: string) {
    const key = kind + color
    let m = cache.get(key)
    if (m) return m
    const c = new THREE.Color(color)
    switch (kind) {
      case "paint":
        m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.15 })
        break
      case "metal":
        m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.38, metalness: 0.75 })
        break
      case "matte":
        m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, metalness: 0 })
        break
      case "rubber":
        m = new THREE.MeshStandardMaterial({ color: c, roughness: 1, metalness: 0 })
        break
      case "glow":
        // ярче белого: такие детали (лампы, экраны, индикаторы) подхватывает свечение постобработки
        m = new THREE.MeshBasicMaterial({ color: c.multiplyScalar(2.4) })
        break
      case "add":
        m = new THREE.MeshBasicMaterial({ color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
        break
      case "wire":
        m = new THREE.MeshStandardMaterial({ color: c, map: wire, transparent: true, side: THREE.DoubleSide, forceSinglePass: true, depthWrite: false, roughness: 0.6, metalness: 0.3 })
        break
      case "curtain":
        // сварочная ширма: полупрозрачная зелёная плёнка
        m = new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.6, side: THREE.DoubleSide, forceSinglePass: true, depthWrite: false, roughness: 0.45, metalness: 0 })
        break
      case "hazard":
        m = new THREE.MeshStandardMaterial({ color: c, map: hazard, roughness: 0.6, metalness: 0.1 })
        break
      case "clad":
        m = new THREE.MeshStandardMaterial({ color: c, map: clad, roughness: 0.6, metalness: 0.2 })
        break
      case "door":
        m = new THREE.MeshStandardMaterial({ color: c, map: door, roughness: 0.55, metalness: 0.3 })
        break
    }
    cache.set(key, m)
    return m
  }

  type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial | THREE.MeshBasicMaterial>
  function mesh(parent: THREE.Object3D, g: THREE.BufferGeometry, kind: Kind, color: string, scale: V3, pos: V3, rot?: V3): Mesh {
    const m = new THREE.Mesh(g, mat(kind, color) as THREE.MeshStandardMaterial)
    m.scale.set(...scale)
    m.position.set(...pos)
    if (rot) m.rotation.set(...rot)
    parent.add(m)
    return m
  }

  /** Куб по центру. */
  const box = (p: THREE.Object3D, kind: Kind, color: string, size: V3, pos: V3, rotY = 0) => mesh(p, geo.box, kind, color, size, pos, rotY ? [0, rotY, 0] : undefined)
  /** Куб, стоящий на y (y — низ). */
  const put = (p: THREE.Object3D, kind: Kind, color: string, size: V3, pos: V3, rotY = 0) => box(p, kind, color, size, [pos[0], pos[1] + size[1] / 2, pos[2]], rotY)
  /** Цилиндр: ось по y; axis "x" или "z" — повернуть. */
  function cyl(p: THREE.Object3D, kind: Kind, color: string, r: number, h: number, pos: V3, axis: "y" | "x" | "z" = "y", low = false) {
    const rot: V3 | undefined = axis === "x" ? [0, 0, Math.PI / 2] : axis === "z" ? [Math.PI / 2, 0, 0] : undefined
    return mesh(p, low ? geo.cyl8 : geo.cyl, kind, color, [r * 2, h, r * 2], pos, rot)
  }
  /** Скруглённый куб по центру и стоящий на y. */
  const rbox = (p: THREE.Object3D, kind: Kind, color: string, size: V3, pos: V3, rotY = 0) => mesh(p, geo.rbox, kind, color, size, pos, rotY ? [0, rotY, 0] : undefined)
  const rput = (p: THREE.Object3D, kind: Kind, color: string, size: V3, pos: V3, rotY = 0) => rbox(p, kind, color, size, [pos[0], pos[1] + size[1] / 2, pos[2]], rotY)
  /** Капсула радиуса r и общей длины len, ось по y, центр в pos. */
  const capsule = (p: THREE.Object3D, kind: Kind, color: string, r: number, len: number, pos: V3) => mesh(p, geo.capsule, kind, color, [r * 2, len / 2, r * 2], pos)
  /** Сужающийся цилиндр (низ шире): звенья роботов. */
  const cone = (p: THREE.Object3D, kind: Kind, color: string, r: number, h: number, pos: V3) => mesh(p, geo.cone, kind, color, [r * 2, h, r * 2], pos)
  const ball = (p: THREE.Object3D, kind: Kind, color: string, r: number, pos: V3) => mesh(p, geo.sphere, kind, color, [r * 2, r * 2, r * 2], pos)
  const dome = (p: THREE.Object3D, kind: Kind, color: string, r: number, pos: V3) => mesh(p, geo.dome, kind, color, [r * 2, r * 2, r * 2], pos)
  /** Вертикальная плоскость шириной w и высотой h, повёрнутая на rotY. */
  const panel = (p: THREE.Object3D, kind: Kind, color: string, w: number, h: number, pos: V3, rotY = 0) => mesh(p, geo.plane, kind, color, [w, h, 1], pos, [0, rotY, 0])

  /** Балка-брусок толщиной t между двумя точками. */
  const up = new THREE.Vector3(0, 1, 0)
  function beam(p: THREE.Object3D, kind: Kind, color: string, a: V3, b: V3, t: number, t2 = t) {
    const va = new THREE.Vector3(...a)
    const vb = new THREE.Vector3(...b)
    const dir = vb.clone().sub(va)
    const len = dir.length()
    const m = mesh(p, geo.box, kind, color, [t, len, t2], [0, 0, 0])
    m.position.copy(va.add(vb).multiplyScalar(0.5))
    m.quaternion.setFromUnitVectors(up, dir.normalize())
    return m
  }

  function group(parent: THREE.Object3D, pos: V3 = [0, 0, 0], rotY = 0) {
    const g = new THREE.Group()
    g.position.set(...pos)
    g.rotation.y = rotY
    parent.add(g)
    return g
  }

  return {
    box,
    put,
    rbox,
    rput,
    capsule,
    cone,
    cyl,
    ball,
    dome,
    panel,
    beam,
    group,
    dispose() {
      for (const t of [wire, hazard, clad, door]) t.dispose()
      for (const m of cache.values()) m.dispose()
      for (const g of Object.values(geo)) g.dispose()
    },
  }
}

export type Kit = ReturnType<typeof createKit>
export type { V3 }
