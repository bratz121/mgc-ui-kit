/* У n8ao нет своих типов — только то, что использует сцена. */
declare module "n8ao" {
  import type { Pass } from "postprocessing"
  import type * as THREE from "three"
  export class N8AOPostPass extends Pass {
    constructor(scene: THREE.Scene, camera: THREE.Camera, width?: number, height?: number)
    configuration: {
      aoRadius: number
      distanceFalloff: number
      intensity: number
      aoSamples: number
      denoiseSamples: number
      denoiseRadius: number
      halfRes: boolean
      transparencyAware: boolean
      color: THREE.Color
    }
    setQualityMode(mode: "Performance" | "Low" | "Medium" | "High" | "Ultra"): void
  }
}
