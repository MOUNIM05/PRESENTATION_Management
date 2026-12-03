import { Component, Suspense, memo, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode, MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import { products } from '../data/content';

type WorldProps = { active: number; reduced: boolean; progress: MutableRefObject<number>; product: number; onProduct: (index: number) => void; swot: number; onSwot: (index: number) => void; onReady: () => void };
const colors = ['#f35325', '#81bc06', '#05a6f0', '#ffba08'];

export function MicrosoftSculpture({ reduced = false }: { reduced?: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }, delta) => {
    if (group.current && !reduced) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -.42 + Math.sin(clock.elapsedTime * .18) * .12, 3, delta);
      group.current.rotation.x = .14 + Math.sin(clock.elapsedTime * .22) * .035;
      group.current.position.y = Math.sin(clock.elapsedTime * .45) * .09;
    }
  });
  return <group ref={group} rotation={[.14, -.42, -.035]}>
    {colors.map((color, i) => {
      const x = i % 2 === 0 ? -.79 : .79;
      const y = i < 2 ? .79 : -.79;
      return <group key={color} position={[x, y, 0]}>
        <RoundedBox args={[1.47, 1.47, .4]} radius={.035} smoothness={3}>
          <meshStandardMaterial color="#18283f" metalness={.9} roughness={.2} />
        </RoundedBox>
        <RoundedBox args={[1.435, 1.435, .12]} radius={.025} smoothness={3} position={[0, 0, .22]}>
          <meshPhysicalMaterial color={color} metalness={.38} roughness={.19} clearcoat={1} clearcoatRoughness={.12} emissive={color} emissiveIntensity={.13} />
        </RoundedBox>
        <mesh position={[0, .696, .287]}><boxGeometry args={[1.37, .012, .006]} /><meshBasicMaterial color="#ffffff" transparent opacity={.4} /></mesh>
      </group>;
    })}
  </group>;
}

function Particles({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      const seed = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      array[i * 3] = (seed - Math.floor(seed) - .5) * 24;
      array[i * 3 + 1] = (Math.sin(i * 1.7) * .5) * 13;
      array[i * 3 + 2] = -2 - ((i * 3.37) % 12);
    }
    return array;
  }, []);
  useFrame((_state, delta) => { if (ref.current && !reduced) ref.current.rotation.y += delta * .008; });
  return <points ref={ref}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <pointsMaterial color="#71a1d0" size={.017} transparent opacity={.6} depthWrite={false} sizeAttenuation />
  </points>;
}

function OrbitalLines({ future = false }: { future?: boolean }) {
  return <group rotation={[.1, -.35, .2]}>
    {[0, 1, 2].map(i => <mesh key={i} rotation={[Math.PI / 2 + i * .35, i * .5, .2]}>
      <torusGeometry args={[2.7 + i * .3, future ? .012 : .006, 5, 120]} />
      <meshBasicMaterial color={i === 1 ? '#7357ff' : '#2674af'} transparent opacity={future ? .65 : .3} />
    </mesh>)}
  </group>;
}

const orbitPositions: [number, number, number][] = [[-2.6, 1.25, .1], [0, 2.35, -.5], [2.5, 1.15, -.1], [2.5, -1.15, .15], [0, -2.25, .2], [-2.6, -1.15, .3]];

function Ecosystem({ selected, onSelect, reduced }: { selected: number; onSelect: (i: number) => void; reduced: boolean }) {
  useEffect(() => () => { document.body.style.cursor = ''; }, []);
  return <group>
    <OrbitalLines />
    {products.map((product, i) => <Float key={product.name} speed={reduced ? 0 : 1} floatIntensity={.18} rotationIntensity={.05} position={orbitPositions[i]}>
      <group onClick={() => onSelect(i)} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
        <RoundedBox args={[.68, .68, .19]} radius={.08} smoothness={3}>
          <meshStandardMaterial color={selected === i ? product.color : '#14283d'} emissive={product.color} emissiveIntensity={selected === i ? .4 : .08} metalness={.6} roughness={.25} />
        </RoundedBox>
        <Html center position={[0, -.6, 0]} distanceFactor={10} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}><span className={`orbit-label ${selected === i ? 'selected' : ''}`}>{product.name}</span></Html>
      </group>
    </Float>)}
  </group>;
}

function Network({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => Array.from({ length: 32 }, (_, i) => {
    const phi = Math.acos(1 - 2 * ((i + .5) / 32));
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return new THREE.Vector3(2.5 * Math.cos(theta) * Math.sin(phi), 2.5 * Math.sin(theta) * Math.sin(phi), 2.5 * Math.cos(phi));
  }), []);
  const lines = useMemo(() => nodes.flatMap((a, i) => nodes.slice(i + 1).filter(b => a.distanceTo(b) < 1.65).map(b => [a, b])), [nodes]);
  useFrame(({ clock }) => { if (group.current && !reduced) group.current.rotation.y = clock.elapsedTime * .035; });
  return <group ref={group}>
    {lines.map((points, i) => <Line key={i} points={points} color="#1c75ae" lineWidth={.7} transparent opacity={.35} />)}
    {nodes.map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[i % 4 === 0 ? .075 : .04, 8, 8]} /><meshBasicMaterial color={i % 4 === 0 ? '#b59dff' : '#00c8ff'} /></mesh>)}
    <mesh><icosahedronGeometry args={[1.35, 1]} /><meshStandardMaterial color="#073763" metalness={.8} roughness={.15} wireframe /></mesh>
  </group>;
}

function Timeline() {
  return <group rotation={[0, -.3, -.18]}>
    <Line points={[[-3, 0, 0], [3, 0, 0]]} color="#2b89c8" lineWidth={1} />
    {Array.from({ length: 6 }, (_, i) => <group key={i} position={[-3 + i * 1.2, 0, 0]}>
      <RoundedBox args={[.5, .5 + i * .12, .5]} radius={.03} position={[0, .25 + i * .06, 0]}><meshPhysicalMaterial color={colors[i % 4]} metalness={.55} roughness={.2} clearcoat={1} /></RoundedBox>
    </group>)}
  </group>;
}

function Portal({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (ref.current && !reduced) ref.current.rotation.z = clock.elapsedTime * .025; });
  return <group ref={ref} rotation={[0, -.35, .1]}>
    {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[0, 0, -i * .4]} rotation={[0, 0, i * .09]}>
      <torusGeometry args={[2 - i * .06, .025, 4, 4]} /><meshStandardMaterial color={i % 2 ? '#7357ff' : '#0078d4'} emissive={i % 2 ? '#7357ff' : '#0078d4'} emissiveIntensity={.7} metalness={.5} roughness={.3} />
    </mesh>)}
  </group>;
}

function SwotGeometry({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  return <group rotation={[.08, .18, 0]}>{['#00c8ff', '#7357ff', '#81bc06', '#f35325'].map((color, i) => <group key={color} position={[i % 2 ? .95 : -.95, i < 2 ? .95 : -.95, selected === i ? .2 : 0]} onClick={() => onSelect(i)}>
    <RoundedBox args={[1.75, 1.75, .35]} radius={.035} smoothness={3}><meshPhysicalMaterial color="#0c1c30" emissive={color} emissiveIntensity={selected === i ? .18 : .025} metalness={.75} roughness={.2} clearcoat={1} /></RoundedBox>
    <Line points={[[-.86, .85, .19], [.86, .85, .19], [.86, -.85, .19]]} color={color} transparent opacity={selected === i ? .8 : .25} />
  </group>)}</group>;
}

function Scene({ active, reduced, progress, product, onProduct, swot, onSwot, onReady }: WorldProps) {
  const logo = useRef<THREE.Group>(null);
  const extras = useRef<THREE.Group>(null);
  const { camera, pointer, viewport, size } = useThree();
  const mobile = size.width <= 900;
  const artCenter = Math.min(285, Math.max(220, size.height * .31));
  const mobileArtY = viewport.height * (.5 - artCenter / size.height);
  const mobileLogoScale = Math.min(size.width * .52, 250) / size.height * viewport.height / 3.1;
  const config = useMemo(() => {
    if (active === 11) return { x: 0, y: mobile ? viewport.height * (.5 - 200 / size.height) : 2.0, scale: mobile ? mobileLogoScale * .6 : .5 };
    if (active === 5) return { x: mobile ? 0 : viewport.width * .245, y: mobile ? mobileArtY : 0, scale: mobile ? mobileLogoScale * .6 : .47 };
    if ([6, 9, 10].includes(active)) return { x: 2.7, y: 0, scale: 0 };
    if (active === 0) return { x: mobile ? 0 : viewport.width * .235, y: mobile ? mobileArtY : .12, scale: mobile ? mobileLogoScale : 1.1 };
    return { x: 3.3, y: .3, scale: .55 };
  }, [active, mobile, mobileArtY, mobileLogoScale, size.height, viewport.height, viewport.width]);
  useEffect(() => { onReady(); }, [onReady]);
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, .05);
    const amount = reduced ? 0 : 1;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * .3 * amount, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * .15 * amount + Math.sin(progress.current * Math.PI * 2) * .25 * amount, 2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 10.5 + Math.sin(progress.current * Math.PI * 3) * .5 * amount, 2, dt);
    camera.lookAt(0, 0, 0);
    if (logo.current) {
      logo.current.position.x = reduced ? config.x : THREE.MathUtils.damp(logo.current.position.x, config.x, 3, dt);
      logo.current.position.y = reduced ? config.y : THREE.MathUtils.damp(logo.current.position.y, config.y, 3, dt);
      logo.current.scale.setScalar(reduced ? config.scale : THREE.MathUtils.damp(logo.current.scale.x, config.scale, 3, dt));
      logo.current.rotation.z = Math.sin(clock.elapsedTime * .12) * .025 * amount;
    }
  });
  return <>
    <ambientLight intensity={.5} />
    <directionalLight position={[-3, 5, 7]} intensity={3} color="#d6eaff" />
    <pointLight position={[4, 2, 4]} intensity={35} color="#66bfff" distance={15} />
    <pointLight position={[0, -2, 1]} intensity={18} color="#7357ff" distance={10} />
    <Environment resolution={64} frames={1}>
      <Lightformer form="rect" intensity={3} scale={[8, 3, 1]} position={[-3, 4, 6]} rotation={[0, .3, 0]} />
      <Lightformer form="rect" intensity={2} color="#72b5ff" scale={[3, 8, 1]} position={[5, 0, 2]} rotation={[0, -Math.PI / 2, 0]} />
      <Lightformer form="rect" intensity={1} color="#7357ff" scale={[4, 4, 1]} position={[-3, -2, 3]} />
    </Environment>
    <Particles reduced={reduced} />
    <group ref={logo} position={[config.x, config.y, 0]} scale={config.scale}>
      <MicrosoftSculpture reduced={reduced} />
      {active === 0 && <OrbitalLines />}
    </group>
    <group ref={extras} position={[mobile ? 0 : viewport.width * .245, mobile ? mobileArtY : 0, 0]} scale={mobile ? mobileLogoScale * .85 : 1}>
      {active === 5 && <Ecosystem selected={product} onSelect={onProduct} reduced={reduced} />}
      {active === 6 && <Network reduced={reduced} />}
      {active === 10 && <Portal reduced={reduced} />}
      {active === 3 && <group position={[0, -1.8, 0]}><Timeline /></group>}
    </group>
    {active === 9 && <group position={[mobile ? 0 : -2.7, mobile ? 0 : -1.25, -.1]} scale={mobile ? .6 : .88}><SwotGeometry selected={swot} onSelect={onSwot} /></group>}
    <gridHelper args={[40, 40, '#16466e', '#101e32']} position={[0, -3.5, 0]} rotation={[0, .2, 0]} />
    <fog attach="fog" args={['#05070d', 9, 28]} />
  </>;
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { document.body.dataset.webgl = 'fallback'; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Fallback({ active, onReady }: { active: number; onReady: () => void }) {
  useEffect(() => { onReady(); }, [onReady]);
  return <div className={`world-fallback ${active === 11 ? 'ending' : ''}`} aria-hidden="true"><div className="fallback-sculpture">{colors.map(c => <i key={c} style={{ background: c }} />)}</div><div className="fallback-orbit" /></div>;
}

function World(props: WorldProps) {
  const [supported, setSupported] = useState(() => {
    if (new URLSearchParams(location.search).has('no3d')) return false;
    try { const canvas = document.createElement('canvas'); return Boolean(canvas.getContext('webgl2')); } catch { return false; }
  });
  const fallback = <Fallback active={props.active} onReady={props.onReady} />;
  return <div className="world" aria-label="Environnement Microsoft en trois dimensions" role="img">
    {!supported ? fallback : <SceneBoundary fallback={fallback}>
      <Canvas camera={{ position: [0, 0, 10.5], fov: 43 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        frameloop={props.reduced ? 'demand' : 'always'} fallback={fallback}
        onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; gl.domElement.addEventListener('webglcontextlost', event => { event.preventDefault();setSupported(false); }); }}>
        <Suspense fallback={null}><Scene {...props} /></Suspense>
      </Canvas>
    </SceneBoundary>}
  </div>;
}

export default memo(World);
