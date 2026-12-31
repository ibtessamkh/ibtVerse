import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x) }
const W = 2.1, H = 2.7, D = 2.3, DH = 1.2

/** 3D filing cabinet. render(p) draws the whole scene for scroll progress p; folders land on the `homes` elements. */
export function createCabinet(canvas: HTMLCanvasElement, count: number) {
  const lite = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(lite ? 1.25 : 1.5, window.devicePixelRatio))
  renderer.shadowMap.enabled = !lite
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 2.2, 13)
  camera.lookAt(0, 0.2, 0)

  const sun = new THREE.DirectionalLight(0xffffff, 1.6)
  sun.position.set(4, 8, 6)
  sun.castShadow = true
  sun.shadow.mapSize.set(512, 512)
  sun.shadow.radius = 6
  scene.add(sun)
  const rim = new THREE.DirectionalLight(0xc4a6ea, 1.2)
  rim.position.set(-6, 3, -4)
  scene.add(rim)

  const mat = (color: number, roughness: number, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness })
  const black = mat(0x17161b, 0.38, 0.55), inner = mat(0x0b0a0d, 0.8), chrome = mat(0xd9d9de, 0.18, 1)
  const paper = mat(0xf6f4f8, 0.85), purple = mat(0x4a2a6a, 0.6), coffee = mat(0x3a2417, 0.25), cover = mat(0x25222b, 0.55)

  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, to: THREE.Object3D, r = 0.02) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 3, h / 3, d / 3)), m)
    mesh.position.set(x, y, z)
    mesh.castShadow = mesh.receiveShadow = true
    to.add(mesh)
    return mesh
  }

  const cab = new THREE.Group()
  scene.add(cab)
  // shell: two sides, back, top, bottom, middle rail
  box(0.1, H, D, black, -W / 2, 0, 0, cab)
  box(0.1, H, D, black, W / 2, 0, 0, cab)
  box(W, H, 0.1, black, 0, 0, -D / 2, cab)
  box(W + 0.12, 0.12, D + 0.06, black, 0, H / 2, 0, cab, 0.05)
  box(W + 0.12, 0.14, D + 0.06, black, 0, -H / 2, 0, cab, 0.05)
  box(W, 0.07, D - 0.1, inner, 0, 0, 0, cab)

  const drawer = (y: number) => {
    const g = new THREE.Group()
    g.position.y = y
    cab.add(g)
    const w = W - 0.16
    box(w, DH, 0.09, black, 0, 0, D / 2, g, 0.035)
    box(0.06, DH * 0.6, D - 0.2, black, -w / 2 + 0.06, -0.18, 0, g)
    box(0.06, DH * 0.6, D - 0.2, black, w / 2 - 0.06, -0.18, 0, g)
    box(w - 0.1, 0.05, D - 0.2, inner, 0, -DH / 2 + 0.08, 0, g)
    // label holder and handle
    box(0.5, 0.22, 0.03, chrome, 0, 0.22, D / 2 + 0.055, g)
    box(0.42, 0.15, 0.02, paper, 0, 0.22, D / 2 + 0.072, g)
    box(0.74, 0.07, 0.08, chrome, 0, -0.14, D / 2 + 0.14, g, 0.03)
    box(0.07, 0.07, 0.12, chrome, -0.32, -0.14, D / 2 + 0.08, g)
    box(0.07, 0.07, 0.12, chrome, 0.32, -0.14, D / 2 + 0.08, g)
    // steel runners
    box(0.02, 0.07, D - 0.3, chrome, -w / 2 + 0.02, -0.05, 0, g)
    box(0.02, 0.07, D - 0.3, chrome, w / 2 - 0.02, -0.05, 0, g)
    return g
  }
  const top = drawer(H / 4)
  drawer(-H / 4)

  // hanging files standing inside the top drawer
  for (let i = 0; i < 9; i++) {
    const z = -0.85 + i * 0.21
    box(W - 0.45, 0.82, 0.03, paper, 0, -0.08, z, top)
    box(0.34, 0.11, 0.035, purple, -0.55 + (i % 3) * 0.52, 0.38, z, top)
  }

  // coffee cup, saucer, notebook and pen on top
  const y = H / 2 + 0.06
  const cyl = (rt: number, rb: number, h: number, m: THREE.Material, x: number, cy: number, z: number) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 32), m)
    c.position.set(x, cy, z)
    c.castShadow = c.receiveShadow = true
    cab.add(c)
  }
  cyl(0.3, 0.24, 0.035, paper, -0.5, y + 0.02, 0.35)
  cyl(0.18, 0.13, 0.28, paper, -0.5, y + 0.17, 0.35)
  cyl(0.155, 0.155, 0.01, coffee, -0.5, y + 0.312, 0.35)
  const ear = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 12, 32), paper)
  ear.position.set(-0.3, y + 0.18, 0.35)
  cab.add(ear)
  box(0.78, 0.1, 1.02, cover, 0.45, y + 0.05, -0.1, cab).rotation.y = -0.22
  box(0.05, 0.05, 0.85, chrome, 0.45, y + 0.13, -0.1, cab).rotation.y = 0.25

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.22 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -H / 2 - 0.08
  floor.receiveShadow = true
  scene.add(floor)

  // flying folders
  const FW = 1.5, FH = 1.05
  const folders = Array.from({ length: count }, () => {
    const g = new THREE.Group()
    const m = mat(0xf8f6fa, 0.8), t = mat(0x4a2a6a, 0.6)
    box(FW, FH, 0.04, m, 0, 0, 0, g)
    box(0.48, 0.17, 0.042, t, 0.05, FH / 2 + 0.06, 0, g)
    g.visible = false
    scene.add(g)
    return { g, mats: [m, t] }
  })

  const ray = new THREE.Raycaster()
  const front = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.2)
  const toWorld = (x: number, py: number, w: number, h: number) => {
    ray.setFromCamera(new THREE.Vector2((x / w) * 2 - 1, -(py / h) * 2 + 1), camera)
    return ray.ray.intersectPlane(front, new THREE.Vector3())!
  }

  return {
    render(p: number, homes: HTMLElement[]) {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) renderer.setSize(w, h, false)
      camera.aspect = w / h
      // keep the whole cabinet visible on narrow screens
      camera.fov = w / h < 1 ? 30 + (1 - w / h) * 16 : 30
      camera.updateProjectionMatrix()
      camera.updateMatrixWorld()

      const gone = ease((p - 0.66) / 0.16)
      cab.rotation.y = -2.5 + ease(p / 0.3) * 1.95 + ease((p - 0.3) / 0.5) * 0.25
      cab.position.set(0, -0.35 - (1 - ease(p / 0.16)) * 1.6 - ease((p - 0.34) / 0.3) * 0.75 - gone * 1.4, 0)
      cab.scale.setScalar((w / h < 0.7 ? 0.88 : 1) * (1 - gone * 0.15))
      top.position.z = ease((p - 0.24) / 0.14) * 1.45
      // transparent only while fading, otherwise parts sort wrongly and vanish
      for (const m of [black, inner, chrome, paper, purple, coffee, cover]) {
        if (m.transparent !== gone > 0) { m.transparent = gone > 0; m.needsUpdate = true }
        m.opacity = 1 - gone
      }
      cab.visible = gone < 1
      floor.visible = gone < 0.5
      cab.updateMatrixWorld()

      const rect = canvas.getBoundingClientRect()
      folders.forEach(({ g, mats }, i) => {
        const home = homes[i]
        const k = clamp((p - 0.38 - i * 0.028) / 0.28)
        const land = clamp((p - 0.74) / 0.08)
        g.visible = k > 0 && land < 1 && !!home
        if (!g.visible) return
        const r = home.getBoundingClientRect()
        const cx = r.left - rect.left + r.width / 2, cy = r.top - rect.top + r.height / 2
        const end = toWorld(cx, cy, w, h)
        const size = toWorld(cx + r.width / 2, cy, w, h).distanceTo(end) * 2 / FW
        const from = top.localToWorld(new THREE.Vector3(0, -0.1, -0.5 + (i % 5) * 0.22))
        const up = from.clone().add(new THREE.Vector3(0, 1.5, 0))
        const rise = ease(k / 0.35), fly = ease((k - 0.35) / 0.65)
        g.position.copy(from).lerp(up, rise).lerp(end, fly)
        g.rotation.set(0, (1 - fly) * cab.rotation.y, Math.sin(k * Math.PI) * (i % 2 ? 0.3 : -0.3))
        g.scale.setScalar(THREE.MathUtils.lerp(0.62, size, fly))
        mats.forEach((m) => {
          if (m.transparent !== land > 0) { m.transparent = land > 0; m.needsUpdate = true }
          m.opacity = 1 - land
        })
      })
      renderer.render(scene, camera)
    },
    dispose() {
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose() } })
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
