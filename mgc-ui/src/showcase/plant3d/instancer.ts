/*
 * Instancer: сотни мелких деталей (колёса погрузчиков, каски, лампы колонн) — одним вызовом отрисовки на вид детали.
 *
 * Объекты сцены остаются как есть — «скелетом»: их двигает и прячет обычный код (life.ts), но сами они не рисуются.
 * Детали с одинаковой формой (тип геометрии + параметры) и одинаковым материалом (всё, кроме цвета и прозрачности)
 * сводятся в один InstancedMesh; цвет и видимость каждой детали копируются в экземпляр при sync().
 * Для аддитивных материалов прозрачность переносится в цвет: при сложении цветов это одно и то же.
 */
import * as THREE from "three"

type Source = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial | THREE.MeshStandardMaterial>
type Group = { mesh: THREE.InstancedMesh; parts: Source[] }

const geometryKey = (g: THREE.BufferGeometry) => `${g.type}:${JSON.stringify((g as THREE.BufferGeometry & { parameters?: unknown }).parameters ?? g.uuid)}`
function materialKey(m: THREE.Material) {
  const std = m as THREE.MeshStandardMaterial
  return [m.type, std.roughness, std.metalness, m.transparent, m.blending, m.side, m.depthWrite, std.map?.uuid ?? ""].join("|")
}

const hidden = new THREE.Matrix4().makeScale(0, 0, 0)
const color = new THREE.Color()

function visibleChain(o: THREE.Object3D, root: THREE.Object3D) {
  for (let x: THREE.Object3D | null = o; x && x !== root; x = x.parent) if (!x.visible) return false
  return root.visible
}

export function createInstancer(root: THREE.Object3D, parent: THREE.Object3D) {
  const groups = new Map<string, Group>()
  const sources: Source[] = []
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) sources.push(o as Source)
  })
  for (const src of sources) {
    const key = geometryKey(src.geometry) + "#" + materialKey(src.material)
    let g = groups.get(key)
    if (!g) {
      g = { mesh: null as unknown as THREE.InstancedMesh, parts: [] }
      groups.set(key, g)
    }
    g.parts.push(src)
  }
  for (const g of groups.values()) {
    const first = g.parts[0]
    const material = first.material.clone()
    material.color.set("#fff")
    if (material.blending === THREE.AdditiveBlending) material.opacity = 1
    const mesh = new THREE.InstancedMesh(first.geometry.clone(), material, g.parts.length)
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    mesh.frustumCulled = false // экземпляры разъезжаются по всему цеху: одна сфера на всех всё равно была бы на экране
    for (let i = 0; i < g.parts.length; i++) mesh.setColorAt(i, color.set("#fff"))
    mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage)
    g.mesh = mesh
    parent.add(mesh)
  }
  // скелет не рисуется (ни в кадре, ни в тенях): без слоёв камера его пропускает, а visible остаётся за life.ts
  for (const src of sources) src.layers.disableAll()

  return {
    /** Матрицы и цвета деталей → экземпляры. Перед вызовом root.updateMatrixWorld(). */
    sync() {
      for (const g of groups.values()) {
        g.parts.forEach((src, i) => {
          const shown = visibleChain(src, root)
          g.mesh.setMatrixAt(i, shown ? src.matrixWorld : hidden)
          const m = src.material
          color.copy(m.color)
          if (m.blending === THREE.AdditiveBlending) color.multiplyScalar(m.opacity)
          g.mesh.setColorAt(i, color)
        })
        g.mesh.instanceMatrix.needsUpdate = true
        g.mesh.instanceColor!.needsUpdate = true
      }
    },
    /** Экземпляры, в которые можно попасть лучом (для выбора объекта кликом). */
    meshes: () => [...groups.values()].map((g) => g.mesh),
    /** Деталь-источник по попаданию луча в экземпляр. */
    source(mesh: THREE.Object3D, instanceId: number) {
      for (const g of groups.values()) if (g.mesh === mesh) return g.parts[instanceId]
      return undefined
    },
    /** Сколько вызовов отрисовки вместо sources.length. */
    get calls() {
      return groups.size
    },
    dispose() {
      for (const g of groups.values()) {
        g.mesh.geometry.dispose()
        ;(g.mesh.material as THREE.Material).dispose()
        g.mesh.dispose()
        g.mesh.removeFromParent()
      }
      for (const src of sources) {
        src.geometry.dispose()
        src.material.dispose()
      }
    },
  }
}
