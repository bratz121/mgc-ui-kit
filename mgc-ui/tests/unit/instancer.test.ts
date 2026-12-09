import * as THREE from "three"
import { expect, it } from "vitest"

import { createInstancer } from "@/showcase/plant3d/instancer"

it("packs the instances in view and keeps picking mapped to their sources", () => {
  const root = new THREE.Group()
  const scene = new THREE.Scene()
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const material = new THREE.MeshBasicMaterial()
  const outside = new THREE.Mesh(geometry, material)
  const visible = new THREE.Mesh(geometry, material)
  const hiddenGroup = new THREE.Group()
  const hidden = new THREE.Mesh(geometry, material)
  outside.position.x = 8
  hiddenGroup.visible = false
  hiddenGroup.add(hidden)
  root.add(outside, hiddenGroup, visible)
  root.updateMatrixWorld(true)

  const instancer = createInstancer(root, scene, { compact: true })
  const [batch] = instancer.meshes()
  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 10)
  const projection = new THREE.Matrix4()
  const frustum = new THREE.Frustum()
  const renderFrom = (x: number) => {
    camera.position.set(x, 0, 3)
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    instancer.sync(frustum)
  }
  try {
    renderFrom(0)
    expect(batch.count).toBe(1)
    expect(instancer.source(batch, 0)).toBe(visible)
    expect(instancer.source(batch, 1)).toBeUndefined()

    renderFrom(8)
    expect(batch.count).toBe(1)
    expect(instancer.source(batch, 0)).toBe(outside)

    renderFrom(16)
    expect(batch.count).toBe(0)
    expect(instancer.source(batch, 0)).toBeUndefined()

    // The reflection pass can submit visible actors outside the main camera's frustum.
    instancer.sync()
    expect(batch.count).toBe(2)
    expect(instancer.source(batch, 0)).toBe(outside)
    expect(instancer.source(batch, 1)).toBe(visible)
  } finally {
    instancer.dispose()
  }
})

it("shares an instance group only when the surface maps match", () => {
  const root = new THREE.Group()
  const scene = new THREE.Scene()
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const satin = new THREE.Texture()
  const polished = new THREE.Texture()
  root.add(
    new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: "#b45626", roughnessMap: satin })),
    new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: "#3d6180", roughnessMap: satin })),
    new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: "#898f94", roughnessMap: polished })),
  )
  root.updateMatrixWorld(true)
  const instancer = createInstancer(root, scene)
  try {
    instancer.sync()
    expect(instancer.meshes().map((mesh) => mesh.count)).toEqual([2, 1])
  } finally {
    instancer.dispose()
    satin.dispose()
    polished.dispose()
  }
})
