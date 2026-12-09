import * as THREE from "three"

import { HALL } from "./layout"

type HallLamp = { center: THREE.Vector3; size: THREE.Vector3 }

export function hallLamps(statics: THREE.Object3D, roof: THREE.Object3D, fromBlender: boolean) {
  const bounds = new THREE.Box3()
  const collect = (root: THREE.Object3D, name: string) => {
    const lamps: HallLamp[] = []
    root.traverse((object) => {
      const mesh = object as THREE.Mesh<THREE.BufferGeometry, THREE.Material>
      if (!mesh.isMesh || !mesh.name.startsWith(name)) return
      if (fromBlender && mesh.material.name !== "M_glow_lamp") return
      bounds.setFromObject(mesh)
      lamps.push({ center: bounds.getCenter(new THREE.Vector3()), size: bounds.getSize(new THREE.Vector3()) })
    })
    return lamps
  }
  return { bay: collect(roof, "lamp_bay"), wall: collect(statics, "lamp_wall") }
}

/**
 * R задаёт рассеянный свет на полу, G и B — формы светильников в плоскости подвеса.
 * Форма отражения размыта здесь, чтобы бетон не требовал зеркального прохода сцены.
 */
export function hallLightTexture(lamps: ReturnType<typeof hallLamps>) {
  const scale = 4
  const canvas = document.createElement("canvas")
  canvas.width = (HALL.x1 - HALL.x0) * scale
  canvas.height = (HALL.z1 - HALL.z0) * scale
  const ctx = canvas.getContext("2d")!
  ctx.fillStyle = "black"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.globalCompositeOperation = "lighter"
  const stamp = (lamp: HallLamp, radius: number, rgb: string, strength: number) => {
    ctx.save()
    ctx.translate((lamp.center.x - HALL.x0) * scale, (lamp.center.z - HALL.z0) * scale)
    ctx.scale((radius + lamp.size.x / 2) * scale, (radius + lamp.size.z / 2) * scale)
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gradient.addColorStop(0, `rgba(${rgb}, ${strength})`)
    gradient.addColorStop(0.35, `rgba(${rgb}, ${strength * 0.62})`)
    gradient.addColorStop(0.7, `rgba(${rgb}, ${strength * 0.13})`)
    gradient.addColorStop(1, `rgba(${rgb}, 0)`)
    ctx.fillStyle = gradient
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  for (const lamp of lamps.bay) {
    stamp(lamp, 8, "255, 0, 0", 0.68)
    stamp(lamp, 2.45, "0, 255, 0", 0.92)
  }
  for (const lamp of lamps.wall) {
    stamp(lamp, 6.7, "255, 0, 0", 0.48)
    stamp(lamp, 2.35, "0, 0, 255", 0.93)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.name = "hall-light-distribution"
  return {
    texture,
    heights: new THREE.Vector2(lamps.bay[0]?.center.y ?? HALL.h - 1.3, lamps.wall[0]?.center.y ?? HALL.h - 1.7),
  }
}
