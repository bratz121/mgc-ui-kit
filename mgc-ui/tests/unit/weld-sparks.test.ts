import { BufferGeometry, LineSegments, Mesh, MeshBasicMaterial, Object3D, Scene } from "three"
import { expect, it } from "vitest"

import { createWeldSparks } from "@/showcase/body3d/weld-sparks"

it.each([false, true])("искры привязаны к электроду и гаснут после сварки (уменьшение движения: %s)", (reduced) => {
  const scene = new Scene()
  const robot = { welding: true, tip: new Object3D(), flash: new Mesh(new BufferGeometry(), new MeshBasicMaterial()) }
  robot.tip.position.set(12, 1, -6)
  const sparks = createWeldSparks(scene, [robot])
  const streaks = scene.getObjectByName("weld-sparks") as LineSegments

  sparks.step(1 / 60, reduced)
  expect(streaks.visible).toBe(true)
  expect(streaks.geometry.drawRange.count).toBe(reduced ? 6 : 14)
  expect(streaks.geometry.attributes.position.getX(0)).toBeCloseTo(12, 0)
  expect(streaks.geometry.attributes.position.getY(0)).toBeCloseTo(1, 0)
  expect(streaks.geometry.attributes.position.getZ(0)).toBeCloseTo(-6, 0)

  robot.welding = false
  for (let frame = 0; frame < 24; frame++) sparks.step(1 / 60, reduced)
  expect(streaks.visible).toBe(false)
  expect(streaks.geometry.drawRange.count).toBe(0)
  expect(robot.flash.visible).toBe(false)

  sparks.dispose()
  robot.flash.geometry.dispose()
  robot.flash.material.dispose()
  expect(scene.getObjectByName("weld-sparks")).toBeUndefined()
})
