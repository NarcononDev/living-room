import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/* Scene */
const scene = new THREE.Scene()

/* -----------------------
   CAMERA (pulled back)
------------------------*/
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

// 👇 set camera OUTSIDE the island nicely
camera.position.set(22, 22, -24)


/* Renderer */
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false
})

renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

/* 🌟 HIGH QUALITY LIGHTING RESPONSE */
renderer.outputColorSpace = THREE.SRGBColorSpace

renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.2

renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

/* -----------------------
   ORBIT CONTROLS
------------------------*/
const controls = new OrbitControls(camera, renderer.domElement)

// smooth movement
controls.enableDamping = true
controls.dampingFactor = 0.05

// optional: limit weird camera flips
controls.maxPolarAngle = Math.PI * 0.49


/* Light */
const light = new THREE.DirectionalLight(0xffffff, 2)
light.position.set(5, 5, 5)
scene.add(light)

scene.add(new THREE.AmbientLight(0xffffff, 0.5))

/* Load Island */
const loader = new GLTFLoader()

loader.load('/models/island.glb', (gltf) => {
  scene.add(gltf.scene)
})

/* Animate */
function animate() {
  requestAnimationFrame(animate)
  renderer.render(scene, camera)
}
animate()

/* Resize */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})