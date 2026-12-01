import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, Float, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing'

const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Trébol 3D ---------- */

function useLeafGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape()
    shape.absarc(0, 0, 1, 0, Math.PI * 2, false)
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.28,
      bevelSize: 0.22,
      bevelSegments: 10,
      curveSegments: 72,
    })
    g.center()
    return g
  }, [])
}

function useStemGeometry() {
  return useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.2, 0),
      new THREE.Vector3(0.28, -1.4, 0.05),
      new THREE.Vector3(-0.15, -2.7, 0),
    ])
    return new THREE.TubeGeometry(curve, 64, 0.14, 24, false)
  }, [])
}

function Clover() {
  const group = useRef()
  const leaf = useLeafGeometry()
  const stem = useStemGeometry()
  const { viewport, size } = useThree()

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ff1f45',
        metalness: 0.15,
        roughness: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        iridescence: 1,
        iridescenceIOR: 1.35,
        iridescenceThicknessRange: [180, 620],
        sheen: 1,
        sheenColor: new THREE.Color('#ff7ab0'),
        emissive: new THREE.Color('#5a0014'),
        emissiveIntensity: 0.6,
      }),
    [],
  )

  const leaves = [
    [0, 1.05],
    [-1.02, -0.5],
    [1.02, -0.5],
  ]

  const portrait = size.width < 768
  const baseX = portrait ? 0 : Math.min(3.1, viewport.width * 0.26)
  const baseY = portrait ? 0.55 : 0.15
  const scale = portrait ? 0.72 : 0.78

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.5)
    const t = state.clock.elapsedTime
    const motion = reduceMotion ? 0 : 1
    // Sigue al mouse + giro continuo + giro extra al hacer scroll
    const targetY = state.pointer.x * 0.6 * motion + Math.sin(t * 0.4) * 0.25 * motion + scroll * Math.PI * 1.2
    const targetX = -state.pointer.y * 0.4 * motion + scroll * 0.6
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, delta)
    g.position.y = THREE.MathUtils.damp(g.position.y, scroll * 1.4, 4, delta)
    g.position.z = THREE.MathUtils.damp(g.position.z, -scroll * 3, 4, delta)
  })

  return (
    <group position={[baseX, baseY, 0]} scale={scale}>
      <Float speed={reduceMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <group ref={group}>
          {leaves.map(([x, y], i) => (
            <mesh key={i} geometry={leaf} material={material} position={[x, y, 0]} />
          ))}
          <mesh material={material} position={[0, 0.05, 0]} scale={0.62} geometry={leaf} />
          <mesh geometry={stem} material={material} position={[0, -0.3, 0]} />
        </group>
      </Float>
    </group>
  )
}

/* ---------- Anillos orbitales ---------- */

function Rings() {
  const a = useRef()
  const b = useRef()
  const c = useRef()
  const { viewport, size } = useThree()
  const portrait = size.width < 768
  const pos = [portrait ? 0 : Math.min(3.1, viewport.width * 0.26), portrait ? 0.55 : 0.15, 0]

  useFrame((_, d) => {
    if (reduceMotion) return
    a.current.rotation.z += d * 0.25
    b.current.rotation.z -= d * 0.18
    c.current.rotation.y += d * 0.3
  })

  return (
    <group position={pos} scale={portrait ? 0.72 : 0.78}>
      <group rotation={[1.2, 0.2, 0]}>
        <mesh ref={a}>
          <torusGeometry args={[3.1, 0.012, 16, 200]} />
          <meshBasicMaterial color="#ff3355" toneMapped={false} />
        </mesh>
      </group>
      <group rotation={[1.4, -0.5, 0.3]}>
        <mesh ref={b}>
          <torusGeometry args={[3.7, 0.008, 16, 200]} />
          <meshBasicMaterial color="#7c5cff" toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={c} rotation={[0.3, 0, 0.4]}>
        <icosahedronGeometry args={[4.6, 1]} />
        <meshBasicMaterial color="#ff2d9b" wireframe transparent opacity={0.025} />
      </mesh>
    </group>
  )
}

/* ---------- Campo de partículas ---------- */

// Generador pseudoaleatorio con semilla: mismo resultado en cada render.
function seeded(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function Particles({ count = 2600 }) {
  const ref = useRef()
  const [positions, colors] = useMemo(() => {
    const p = new Float32Array(count * 3)
    const c = new Float32Array(count * 3)
    const rand = seeded(7)
    const palette = [new THREE.Color('#ff3355'), new THREE.Color('#ff2d9b'), new THREE.Color('#7c5cff'), new THREE.Color('#ffffff')]
    for (let i = 0; i < count; i++) {
      const r = 5 + rand() * 14
      const th = rand() * Math.PI * 2
      const ph = Math.acos(2 * rand() - 1)
      p[i * 3] = r * Math.sin(ph) * Math.cos(th)
      p[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      p[i * 3 + 2] = r * Math.cos(ph) - 4
      const col = palette[rand() < 0.55 ? 3 : Math.floor(rand() * 3)]
      c.set([col.r, col.g, col.b], i * 3)
    }
    return [p, c]
  }, [count])

  useFrame((state, d) => {
    const pts = ref.current
    if (!reduceMotion) pts.rotation.y += d * 0.03
    pts.rotation.x = THREE.MathUtils.damp(pts.rotation.x, state.pointer.y * 0.15, 2, d)
    pts.position.x = THREE.MathUtils.damp(pts.position.x, state.pointer.x * 0.6, 2, d)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ---------- Escena ---------- */

export default function Scene3D() {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
      eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined}
      eventPrefix="client"
      aria-hidden="true"
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 5]} intensity={60} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={50} color="#7c5cff" />
      <pointLight position={[0, -4, 2]} intensity={30} color="#ff2d9b" />

      <Clover />
      <Rings />
      <Particles count={isMobile ? 1200 : 2600} />
      <Sparkles count={isMobile ? 30 : 60} scale={[9, 6, 4]} size={3} speed={reduceMotion ? 0 : 0.4} color="#ff6a85" />

      {/* Reflejos generados localmente (sin descargar mapas HDR) */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[12, 2, 1]} />
        <Lightformer form="rect" intensity={3} color="#ff2d9b" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#7c5cff" position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={2} position={[0, 0, 6]} scale={3} />
      </Environment>

      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom intensity={isMobile ? 0.9 : 1.3} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        <ChromaticAberration offset={[0.0009, 0.0012]} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.2} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  )
}
