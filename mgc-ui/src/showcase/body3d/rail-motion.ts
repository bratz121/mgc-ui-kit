import * as THREE from "three"

import type { RailPlan } from "./layout"

export type RailKit = { carriage: THREE.Object3D; link: THREE.Object3D }

export function createRail(parent: THREE.Object3D, kit: RailKit, plan: RailPlan, x: number, homeZ: number) {
  const { chain, stroke } = plan
  const carriage = new THREE.Group()
  carriage.name = "rail-carriage"
  carriage.position.set(x, 0, homeZ)
  carriage.add(kit.carriage.clone())
  parent.add(carriage)

  const carrier = new THREE.Group()
  carrier.name = "rail-energy-chain"
  carrier.position.x = x + chain.x
  parent.add(carrier)
  const count = Math.round(chain.length / chain.pitch)
  const links = Array.from({ length: count }, () => {
    const link = kit.link.clone()
    carrier.add(link)
    return link
  })
  const pitch = chain.length / count
  const fixedZ = homeZ + chain.anchor
  const bendLength = Math.PI * chain.radius
  const highY = chain.lowY + 2 * chain.radius
  let lastZ = Number.NaN

  return {
    stroke,
    sync(z: number) {
      if (z === lastZ) return
      lastZ = z
      carriage.position.z = z
      // Total length = lower straight + semicircle + upper straight.
      // The fold follows at half the speed of the moving bracket.
      const foldZ = (fixedZ + z + bendLength - chain.length) / 2
      const lower = fixedZ - foldZ
      for (let i = 0; i < count; i++) {
        const distance = (i + 0.5) * pitch
        const link = links[i]
        if (distance < lower) {
          link.position.set(0, chain.lowY, fixedZ - distance)
          link.rotation.x = Math.PI
        } else if (distance < lower + bendLength) {
          const angle = (distance - lower) / chain.radius
          link.position.set(0, chain.lowY + chain.radius * (1 - Math.cos(angle)), foldZ - chain.radius * Math.sin(angle))
          link.rotation.x = Math.PI + angle
        } else {
          link.position.set(0, highY, foldZ + distance - lower - bendLength)
          link.rotation.x = 0
        }
      }
    },
  }
}
