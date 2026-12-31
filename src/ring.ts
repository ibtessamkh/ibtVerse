import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/** Brushed-metal dial with one inlaid segment per field; render(p) turns it with the scroll. */
export function createRing(canvas: HTMLCanvasElement, count: number) {
  const lite = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(lite ? 1.25 : 1.5, window.devicePixelRatio))
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
  camera.position.set(0, 5.6, 7.4)
  camera.lookAt(0, 0, 0)
  const sun = new THREE.DirectionalLight(0xffffff, 1.4)
  sun.position.set(3, 6, 4)
  scene.add(sun)

  const arc = (r0: number, r1: number, a0: number, a1: number, depth: number, m: THREE.Material, y: number, to: THREE.Object3D) => {
    const s = new THREE.Shape()
    s.absarc(0, 0, r1, a0, a1, false)
    s.absarc(0, 0, r0, a1, a0, true)
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 64 })
    const mesh = new THREE.Mesh(g, m)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.y = y
    to.add(mesh)
  }
  const dial = new THREE.Group()
  scene.add(dial)
  const steel = new THREE.MeshStandardMaterial({ color: 0xd4d2da, metalness: 1, roughness: 0.28 })
  arc(1.15, 2.2, 0, Math.PI * 2 - 0.0001, 0.42, steel, -0.25, dial)
  const step = (Math.PI * 2) / count
  for (let i = 0; i < count; i++) {
    // segment i is centred at the front (-90°) when the dial is turned by i steps
    const mid = -Math.PI / 2 - i * step
    const m = new THREE.MeshStandardMaterial({ color: [0x4a2a6a, 0x8b84a0, 0x2c2a33][i % 3], metalness: 0.5, roughness: 0.35 })
    arc(1.38, 1.98, mid - step / 2 + 0.07, mid + step / 2 - 0.07, 0.08, m, 0.19, dial)
  }
  return {
    render(p: number) {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      dial.rotation.y = Math.max(0, Math.min(count - 1, p * count - 0.5)) * step
      renderer.render(scene, camera)
    },
    dispose() {
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose() } })
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
