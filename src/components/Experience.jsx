/* eslint-disable react-hooks/immutability -- en React Three Fiber los objetos 3D se mueven directamente en cada cuadro (useFrame) */
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshReflectorMaterial, Sparkles, SpotLight } from '@react-three/drei'
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import { sceneState } from './sceneScroll'

const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ------------------------------------------------------------------
   Tomas de cámara: una por escena. La cámara viaja entre ellas con el scroll.
   cam = posición de cámara, look = hacia dónde mira,
   pos/rot/scale = cómo se ubica el trébol en esa toma, light = intensidad del foco.
------------------------------------------------------------------- */
const SHOTS = [
  // 0 · Presentación: plano frontal, el trébol aparece bajo el foco
  { cam: [0, 0.3, 6.4], look: [0, 0.3, 0], pos: [0, -0.2, 0], rot: [0, 0, 0], scale: 1, light: 1 },
  // 1 · Software: travelling lateral, trébol a la derecha
  { cam: [-2.8, 0.9, 5.2], look: [0.8, 0.2, 0], pos: [1.5, 0.25, 0], rot: [0.1, -0.9, 0], scale: 0.9, light: 0.8 },
  // 2 · Diseño 3D: contrapicado cercano, el trébol gira sobre sí mismo
  { cam: [1.8, -0.9, 3.6], look: [0, 0.6, 0], pos: [0, 0.4, -0.4], rot: [-0.25, Math.PI, 0.1], scale: 1.05, light: 1.2 },
  // 3 · Proyectos: plano cenital, el trébol se ve desde arriba
  { cam: [2.6, 3.8, 4.4], look: [0, -0.2, 0], pos: [-1.2, 0, 0], rot: [-0.4, Math.PI * 1.5, 0], scale: 0.85, light: 0.7 },
  // 4 · Contacto: alejamiento final, todo el escenario
  { cam: [0, 0.8, 8.5], look: [0, 0.4, 0], pos: [0, -0.1, 0], rot: [0, Math.PI * 2, 0], scale: 1, light: 1.4 },
]

const smooth = (t) => t * t * (3 - 2 * t)
const lerp3 = (out, a, b, t) => out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)

function shotAt(f) {
  const max = SHOTS.length - 1
  const c = Math.min(Math.max(f, 0), max)
  const i = Math.min(Math.floor(c), max - 1)
  return { a: SHOTS[i], b: SHOTS[i + 1], t: smooth(c - i) }
}

/* ---------------- Trébol ---------------- */

function useCloverGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape()
    shape.absarc(0, 0, 1, 0, Math.PI * 2, false)
    const leaf = new THREE.ExtrudeGeometry(shape, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.26,
      bevelSize: 0.2,
      bevelSegments: 10,
      curveSegments: 72,
    })
    leaf.center()
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.2, 0),
      new THREE.Vector3(0.28, -1.4, 0.05),
      new THREE.Vector3(-0.15, -2.6, 0),
    ])
    const stem = new THREE.TubeGeometry(curve, 64, 0.13, 24, false)
    return { leaf, stem }
  }, [])
}

function Clover() {
  const outer = useRef()
  const inner = useRef()
  const { leaf, stem } = useCloverGeometry()
  const { size } = useThree()
  const narrow = size.width < 768
  const tmpP = useMemo(() => new THREE.Vector3(), [])

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#c4112f',
        metalness: 0.35,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 0.55,
        iridescenceIOR: 1.3,
        sheen: 0.6,
        sheenColor: new THREE.Color('#ff6a8a'),
        emissive: new THREE.Color('#3a000b'),
        emissiveIntensity: 0.8,
      }),
    [],
  )

  useFrame((state, delta) => {
    const { a, b, t } = shotAt(sceneState.scene)
    const k = narrow ? 0.35 : 1 // en celular el trébol se mueve menos a los costados
    lerp3(tmpP, a.pos, b.pos, t)
    tmpP.x *= k
    if (narrow) tmpP.y += 0.75 // en celular el trébol queda más arriba, lejos del texto
    const o = outer.current
    o.position.x = THREE.MathUtils.damp(o.position.x, tmpP.x, 3, delta)
    o.position.y = THREE.MathUtils.damp(o.position.y, tmpP.y, 3, delta)
    o.position.z = THREE.MathUtils.damp(o.position.z, tmpP.z, 3, delta)
    for (const ax of ['x', 'y', 'z']) {
      const idx = { x: 0, y: 1, z: 2 }[ax]
      o.rotation[ax] = THREE.MathUtils.damp(o.rotation[ax], a.rot[idx] + (b.rot[idx] - a.rot[idx]) * t, 2.5, delta)
    }
    const s = (a.scale + (b.scale - a.scale) * t) * (narrow ? 0.48 : 0.56)
    o.scale.setScalar(THREE.MathUtils.damp(o.scale.x, s, 3, delta))

    // Bumerán: balanceo continuo de ida y vuelta + respuesta suave al mouse
    const time = state.clock.elapsedTime
    const m = reduceMotion ? 0 : 1
    const i = inner.current
    i.rotation.y = THREE.MathUtils.damp(i.rotation.y, Math.sin(time * 0.45) * 0.45 * m + state.pointer.x * 0.35 * m, 3, delta)
    i.rotation.x = THREE.MathUtils.damp(i.rotation.x, Math.sin(time * 0.3) * 0.12 * m - state.pointer.y * 0.2 * m, 3, delta)
    i.position.y = Math.sin(time * 0.8) * 0.12 * m
  })

  return (
    <group ref={outer} scale={0.56}>
      <group ref={inner}>
        {[
          [0, 1.05],
          [-1.02, -0.5],
          [1.02, -0.5],
        ].map(([x, y], n) => (
          <mesh key={n} geometry={leaf} material={material} position={[x, y + 0.9, 0]} />
        ))}
        <mesh geometry={leaf} material={material} position={[0, 0.95, 0]} scale={0.62} />
        <mesh geometry={stem} material={material} position={[0, 0.6, 0]} />
      </group>
    </group>
  )
}

/* ---------------- Cámara que viaja entre tomas ---------------- */

function CameraRig() {
  const look = useRef(new THREE.Vector3(0, 0.1, 0))
  const tmpC = useMemo(() => new THREE.Vector3(), [])
  const tmpL = useMemo(() => new THREE.Vector3(), [])
  const { size } = useThree()
  const narrow = size.width < 768

  useFrame((state, delta) => {
    const { a, b, t } = shotAt(sceneState.scene)
    lerp3(tmpC, a.cam, b.cam, t)
    lerp3(tmpL, a.look, b.look, t)
    if (narrow) {
      tmpC.z += 2.2 // en celular la cámara se aleja un poco para que entre todo
      tmpC.x *= 0.5
      tmpL.x *= 0.35
    }
    // Bumerán de cámara: un leve vaivén permanente, como cámara en mano
    const time = state.clock.elapsedTime
    if (!reduceMotion) {
      tmpC.x += Math.sin(time * 0.25) * 0.25 + state.pointer.x * 0.3
      tmpC.y += Math.sin(time * 0.18) * 0.12 + state.pointer.y * 0.15
    }
    const cam = state.camera
    cam.position.x = THREE.MathUtils.damp(cam.position.x, tmpC.x, 2.2, delta)
    cam.position.y = THREE.MathUtils.damp(cam.position.y, tmpC.y, 2.2, delta)
    cam.position.z = THREE.MathUtils.damp(cam.position.z, tmpC.z, 2.2, delta)
    look.current.x = THREE.MathUtils.damp(look.current.x, tmpL.x, 2.2, delta)
    look.current.y = THREE.MathUtils.damp(look.current.y, tmpL.y, 2.2, delta)
    look.current.z = THREE.MathUtils.damp(look.current.z, tmpL.z, 2.2, delta)
    cam.lookAt(look.current)
  })
  return null
}

/* ---------------- Foco con haz de luz que se balancea ---------------- */

function SweepingSpot() {
  const ref = useRef()
  const target = useMemo(() => new THREE.Object3D(), [])
  useFrame((state, delta) => {
    const { a, b, t } = shotAt(sceneState.scene)
    const time = state.clock.elapsedTime
    const swing = reduceMotion ? 0 : Math.sin(time * 0.35) * 0.9
    target.position.set(swing, -1.4, 0)
    target.updateMatrixWorld()
    const l = ref.current
    if (l) l.intensity = THREE.MathUtils.damp(l.intensity, 70 * (a.light + (b.light - a.light) * t), 3, delta)
  })
  return (
    <>
      <primitive object={target} />
      <SpotLight
        ref={ref}
        target={target}
        position={[0, 5.5, 0.6]}
        angle={0.42}
        penumbra={0.9}
        distance={11}
        attenuation={7}
        anglePower={5}
        radiusTop={0.15}
        radiusBottom={2.4}
        opacity={0.55}
        intensity={70}
        color="#ff3b5c"
      />
    </>
  )
}

/* ---------------- Polvo en suspensión ---------------- */

function seeded(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function Dust({ count = 900 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const rand = seeded(11)
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (rand() - 0.5) * 16
      p[i * 3 + 1] = rand() * 7 - 1.8
      p[i * 3 + 2] = (rand() - 0.5) * 12
    }
    return p
  }, [count])
  useFrame((_, d) => {
    if (!reduceMotion) ref.current.rotation.y += d * 0.015
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#ffd6de" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

/* ---------------- Escenario ---------------- */

export default function Experience() {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.4] : [1, 1.75]}
      camera={{ position: [0, 0.2, 6.2], fov: 38 }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined}
      eventPrefix="client"
      aria-hidden="true"
    >
      <color attach="background" args={['#040407']} />
      <fog attach="fog" args={['#040407', 5, 15]} />

      <ambientLight intensity={0.08} />
      <pointLight position={[-4, 1.5, -2]} intensity={25} color="#7c5cff" />
      <pointLight position={[4, 0.5, 2.5]} intensity={18} color="#ff2d9b" />

      <CameraRig />
      <SweepingSpot />
      <Clover />
      <Dust count={isMobile ? 450 : 900} />
      <Sparkles count={isMobile ? 18 : 40} scale={[8, 4, 6]} position={[0, 0.5, 0]} size={2.2} speed={reduceMotion ? 0 : 0.25} color="#ff6a85" opacity={0.7} />

      {/* Piso espejado y oscuro */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={isMobile ? 512 : 1024}
          mixBlur={1}
          mixStrength={30}
          roughness={0.9}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#08070c"
          metalness={0.6}
          mirror={0.6}
        />
      </mesh>

      {/* Reflejos generados localmente */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, -5]} scale={[10, 1.5, 1]} />
        <Lightformer form="rect" intensity={2} color="#ff2d9b" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#7c5cff" position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
      </Environment>

      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom intensity={1.1} luminanceThreshold={0.25} luminanceSmoothing={0.85} mipmapBlur />
        <ChromaticAberration offset={[0.0007, 0.0009]} radialModulation={false} modulationOffset={0} />
        <Noise opacity={0.06} premultiply />
        <Vignette eskil={false} offset={0.18} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  )
}
