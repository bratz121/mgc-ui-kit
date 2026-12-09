import * as THREE from "three"

import type { Robot } from "./shop"

const PER_ROBOT = 24

/** Короткие светящиеся следы от электродов. Все роботы рисуются одним вызовом. */
export function createWeldSparks(scene: THREE.Scene, robots: Pick<Robot, "welding" | "tip" | "flash">[]) {
  const capacity = robots.length * PER_ROBOT
  const positions = new Float32Array(capacity * 6)
  const colors = new Float32Array(capacity * 6)
  const heads = new Float32Array(capacity * 3)
  const velocity = new Float32Array(capacity * 3)
  const life = new Float32Array(capacity)
  const next = new Uint8Array(robots.length)
  const cooldown = new Float32Array(robots.length)
  const geometry = new THREE.BufferGeometry()
  const positionAttribute = new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage)
  const colorAttribute = new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage)
  geometry.setAttribute("position", positionAttribute)
  geometry.setAttribute("color", colorAttribute)
  geometry.setDrawRange(0, 0)
  const material = new THREE.LineBasicMaterial({
    vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  })
  const streaks = new THREE.LineSegments(geometry, material)
  streaks.name = "weld-sparks"
  streaks.frustumCulled = false
  streaks.visible = false
  scene.add(streaks)
  const tip = new THREE.Vector3()

  function emit(robotIndex: number, reduced: boolean) {
    const count = reduced ? 3 : 7
    for (let n = 0; n < count; n++) {
      const particle = robotIndex * PER_ROBOT + next[robotIndex]
      next[robotIndex] = (next[robotIndex] + 1) % PER_ROBOT
      const at = particle * 3
      const angle = n * 2 * Math.PI / count + (Math.random() - .5) * 0.9
      const speed = (1.2 + Math.random() * 2.1) * (reduced ? 0.68 : 1)
      life[particle] = 0.19 + Math.random() * 0.16
      heads[at] = tip.x
      heads[at + 1] = tip.y + 0.031
      heads[at + 2] = tip.z
      velocity[at] = Math.cos(angle) * speed
      velocity[at + 1] = 0.4 + Math.random() * 1.65
      velocity[at + 2] = Math.sin(angle) * speed
    }
  }

  function clear() {
    life.fill(0)
    cooldown.fill(0)
    geometry.setDrawRange(0, 0)
    streaks.visible = false
    for (const robot of robots) robot.flash.visible = false
  }

  return {
    step(dt: number, reduced: boolean) {
      robots.forEach((robot, i) => {
        robot.flash.visible = robot.welding
        if (!robot.welding) {
          cooldown[i] = 0
          return
        }
        robot.tip.getWorldPosition(tip)
        robot.flash.position.copy(tip)
        robot.flash.position.y += 0.024
        robot.flash.scale.setScalar(reduced ? 0.16 : 0.26)
        robot.flash.updateMatrixWorld()
        cooldown[i] -= dt
        if (cooldown[i] <= 0) {
          emit(i, reduced)
          cooldown[i] = reduced ? 0.15 : 0.081
        }
      })

      let drawn = 0
      for (let particle = 0; particle < capacity; particle++) {
        if (life[particle] <= 0) continue
        life[particle] = Math.max(0, life[particle] - dt)
        if (!life[particle]) continue
        const index = particle * 3
        velocity[index + 1] -= 8.3 * dt
        heads[index] += velocity[index] * dt
        heads[index + 1] += velocity[index + 1] * dt
        heads[index + 2] += velocity[index + 2] * dt
        if (heads[index + 1] < 0.03) {
          life[particle] = 0
          continue
        }
        const at = drawn * 6
        const length = Math.min(0.055, 0.012 + (0.34 - life[particle]) * 0.19)
        const glow = Math.min(1, life[particle] * 8) * (reduced ? 0.72 : 1.25)
        for (let axis = 0; axis < 3; axis++) {
          positions[at + axis] = heads[index + axis]
          positions[at + 3 + axis] = heads[index + axis] - velocity[index + axis] * length
        }
        colors[at] = glow * 1.85
        colors[at + 1] = glow * 1.22
        colors[at + 2] = glow * 0.54
        colors[at + 3] = glow * 0.7
        colors[at + 4] = glow * 0.19
        colors[at + 5] = glow * 0.032
        drawn++
      }
      geometry.setDrawRange(0, drawn * 2)
      streaks.visible = drawn > 0
      if (drawn) {
        positionAttribute.needsUpdate = true
        colorAttribute.needsUpdate = true
      }
    },
    clear,
    dispose() {
      scene.remove(streaks)
      geometry.dispose()
      material.dispose()
    },
  }
}
