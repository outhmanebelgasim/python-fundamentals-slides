import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { useIsSlideActive } from '@slidev/client'
import type * as THREE from 'three'

/** Décor de chapitre sans texte bitmap : les titres restent en HTML. */
export function useThreeScene(host: Ref<HTMLElement | undefined>, topic: Ref<string>) {
  const noGL = ref(false)
  const active = useIsSlideActive()
  let disposed = false
  let cleanup = () => {}

  onMounted(async () => {
    if (new URLSearchParams(location.search).has('print')) return

    const T = await import('three')
    const { default: gsap } = await import('gsap')

    if (disposed || !host.value) return

    let renderer: THREE.WebGLRenderer

    try {
      renderer = new T.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      })
    } catch {
      noGL.value = true
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x0f172a, 0)
    renderer.outputColorSpace = T.SRGBColorSpace
    host.value.appendChild(renderer.domElement)

    const scene = new T.Scene()
    const camera = new T.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 1, 11)
    camera.lookAt(0, 0, 0)

    scene.add(new T.AmbientLight(0xffffff, 2))

    const keyLight = new T.DirectionalLight(0xffffff, 3)
    keyLight.position.set(4, 6, 5)
    scene.add(keyLight)

    const rimLight = new T.DirectionalLight(0x3776ab, 2)
    rimLight.position.set(-4, 2, -2)
    scene.add(rimLight)

    const group = new T.Group()
    scene.add(group)

    const blue = new T.MeshStandardMaterial({
      color: 0x3776ab,
      metalness: 0.25,
      roughness: 0.35,
    })
    const yellow = new T.MeshStandardMaterial({
      color: 0xffd343,
      metalness: 0.15,
      roughness: 0.4,
    })
    const geometries: THREE.BufferGeometry[] = []

    function addMesh(
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      x: number,
      y: number,
      z: number,
    ): THREE.Mesh {
      geometries.push(geometry)
      const mesh = new T.Mesh(geometry, material)
      mesh.position.set(x, y, z)
      group.add(mesh)
      return mesh
    }

    const isCollection = /LIST|COLLECTION/.test(topic.value)
    const isControlFlow = /CONDITION|BOUCLE/.test(topic.value)

    if (isCollection) {
      for (let index = 0; index < 3; index += 1) {
        const material = index === 1 ? yellow : blue
        addMesh(new T.BoxGeometry(0.9, 0.9, 0.9), material, (index - 1) * 1.35, 0, 0)
      }
    } else if (isControlFlow) {
      addMesh(new T.TorusGeometry(1.2, 0.12, 16, 80), blue, 0, 0, 0)
      addMesh(new T.SphereGeometry(0.25, 32, 24), yellow, 1.2, 0, 0)
    } else {
      const cube = addMesh(new T.BoxGeometry(1.6, 1.6, 1.6), blue, -0.6, 0, 0)
      cube.rotation.set(0.35, 0.55, 0.08)

      const ring = addMesh(new T.TorusGeometry(1.1, 0.1, 16, 80), yellow, 0.9, 0.25, 0.1)
      ring.rotation.set(0.4, -0.5, 0.2)
    }

    let timeline: gsap.core.Timeline | undefined

    function render(): void {
      if (active.value) renderer.render(scene, camera)
    }

    function enter(): void {
      timeline?.kill()
      group.rotation.set(0, 0, 0)

      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        render()
        return
      }

      timeline = gsap
        .timeline({ onUpdate: render })
        .fromTo(group.rotation, { y: -0.25 }, { y: 0.15, duration: 1.1, ease: 'power2.out' })
        .fromTo(
          group.position,
          { y: -0.15 },
          { y: 0, duration: 1.1, ease: 'power2.out' },
          0,
        )
    }

    function resize(): void {
      if (!host.value) return

      const { width, height } = host.value.getBoundingClientRect()
      if (!width || !height) return

      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      render()
    }

    let frame = 0
    const onWindowResize = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(resize)
    }

    window.addEventListener('resize', onWindowResize)

    const observer = new ResizeObserver(resize)
    observer.observe(host.value)
    resize()

    if (active.value) enter()

    const stopWatching = watch(active, (isActive) => {
      if (isActive) {
        resize()
        enter()
      } else {
        timeline?.pause()
      }
    })

    cleanup = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onWindowResize)
      stopWatching()
      observer.disconnect()
      timeline?.kill()
      geometries.forEach((geometry) => geometry.dispose())
      blue.dispose()
      yellow.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  })

  onBeforeUnmount(() => {
    disposed = true
    cleanup()
  })

  return { noGL }
}
