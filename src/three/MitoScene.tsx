/**
 * Escena 3D conceptual de una mitocondria (React Three Fiber).
 * Geometría deliberadamente esquemática: las proporciones NO son reales (los complejos se
 * agrandan muchísimo para poder verlos). El movimiento de partículas es determinista (depende
 * solo del tiempo) y representa la dirección del flujo, no su velocidad real.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import type { Group, Mesh } from 'three';
import { STRUCTURE_BY_ID, type MitoStep, type StructureId } from './mitoData';

interface Props {
  step: MitoStep;
  selected: StructureId | null;
  onSelect: (id: StructureId) => void;
  lowPower: boolean;
  animate: boolean;
  showLabels: boolean;
}

/** Posiciones (x) de los complejos sobre la cresta destacada, que es el plano y = 0. */
const COMPLEX_X: Record<'c1' | 'c2' | 'q' | 'c3' | 'cytc' | 'c4' | 'atpasa', number> = { c1: -2.4, c2: -1.4, q: -0.9, c3: -0.1, cytc: 0.45, c4: 1.1, atpasa: 2.4 };

const LABEL: Record<keyof typeof COMPLEX_X, string> = { c1: 'I', c2: 'II', q: 'Q', c3: 'III', cytc: 'cit c', c4: 'IV', atpasa: 'ATP sintasa' };

function useHighlight(id: StructureId, selected: StructureId | null, step: MitoStep) {
  const focused = step.focus.includes(id);
  const isSel = selected === id;
  return { emissive: isSel ? '#ffffff' : focused ? STRUCTURE_BY_ID[id].color : '#000000', emissiveIntensity: isSel ? 0.45 : focused ? 0.35 : 0, opacity: selected && !isSel && !focused ? 0.5 : 1 };
}

function Selectable({ id, children, onSelect }: { id: StructureId; children: React.ReactNode; onSelect: (id: StructureId) => void }) {
  return (
    <group
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
      }}
    >
      {children}
    </group>
  );
}

function Complex({ id, props, size, seg }: { id: keyof typeof COMPLEX_X; props: Props; size: [number, number, number]; seg: number }) {
  const h = useHighlight(id, props.selected, props.step);
  const s = STRUCTURE_BY_ID[id];
  const y = id === 'cytc' ? 0.45 : id === 'q' ? 0 : 0;
  return (
    <Selectable id={id} onSelect={props.onSelect}>
      <mesh position={[COMPLEX_X[id], y, 0]}>
        {id === 'q' || id === 'cytc' ? <sphereGeometry args={[size[0], seg, seg]} /> : <capsuleGeometry args={[size[0], size[1], 4, seg]} />}
        <meshStandardMaterial color={s.color} emissive={h.emissive} emissiveIntensity={h.emissiveIntensity} transparent opacity={h.opacity} roughness={0.5} />
      </mesh>
    </Selectable>
  );
}

function AtpSynthase({ props, seg }: { props: Props; seg: number }) {
  const rotor = useRef<Group>(null);
  const h = useHighlight('atpasa', props.selected, props.step);
  useFrame((_, dt) => {
    if (rotor.current && props.animate && props.step.show.protonsIn) rotor.current.rotation.y += dt * 2.2;
  });
  const x = COMPLEX_X.atpasa;
  return (
    <Selectable id="atpasa" onSelect={props.onSelect}>
      {/* Fo en la membrana */}
      <group ref={rotor} position={[x, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.25, seg]} />
          <meshStandardMaterial color="#ca8a04" emissive={h.emissive} emissiveIntensity={h.emissiveIntensity} transparent opacity={h.opacity} />
        </mesh>
        <mesh position={[0.18, 0, 0]}>
          <boxGeometry args={[0.08, 0.27, 0.08]} />
          <meshStandardMaterial color="#713f12" />
        </mesh>
      </group>
      {/* Eje y cabeza F1 hacia la matriz (y < 0) */}
      <mesh position={[x, -0.4, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.55, 8]} />
        <meshStandardMaterial color="#a16207" />
      </mesh>
      <mesh position={[x, -0.85, 0]}>
        <sphereGeometry args={[0.38, seg, seg]} />
        <meshStandardMaterial color="#eab308" emissive={h.emissive} emissiveIntensity={h.emissiveIntensity} transparent opacity={h.opacity} />
      </mesh>
    </Selectable>
  );
}

/** Partículas deterministas: posición = f(tiempo, índice). */
function Particles({ step, animate, lowPower }: { step: MitoStep; animate: boolean; lowPower: boolean }) {
  const n = lowPower ? 4 : 8;
  const refs = useRef<(Mesh | null)[]>([]);
  const groups = useMemo(() => {
    const g: { kind: 'e' | 'out' | 'in' | 'atp'; i: number }[] = [];
    if (step.show.electrons) for (let i = 0; i < n; i++) g.push({ kind: 'e', i });
    if (step.show.protonsOut) for (let i = 0; i < n; i++) g.push({ kind: 'out', i });
    if (step.show.protonsIn) for (let i = 0; i < n; i++) g.push({ kind: 'in', i });
    if (step.show.atp) for (let i = 0; i < Math.ceil(n / 2); i++) g.push({ kind: 'atp', i });
    return g;
  }, [step, n]);
  const time = useRef(0);
  useFrame((_, dt) => {
    if (animate) time.current += dt;
    const t = time.current;
    groups.forEach((p, k) => {
      const m = refs.current[k];
      if (!m) return;
      const phase = ((t * 0.35 + p.i / (p.kind === 'atp' ? Math.ceil(n / 2) : n)) % 1 + 1) % 1;
      if (p.kind === 'e') {
        // Recorrido CI → Q → CIII → cit c → CIV a lo largo de la cresta.
        const x = COMPLEX_X.c1 + phase * (COMPLEX_X.c4 - COMPLEX_X.c1);
        const y = x > COMPLEX_X.c3 && x < COMPLEX_X.c4 ? 0.45 * Math.sin(((x - COMPLEX_X.c3) / (COMPLEX_X.c4 - COMPLEX_X.c3)) * Math.PI) : 0;
        m.position.set(x, y, 0.35);
      } else if (p.kind === 'out') {
        const src = [COMPLEX_X.c1, COMPLEX_X.c3, COMPLEX_X.c4][p.i % 3];
        m.position.set(src + 0.15 * ((p.i % 2) - 0.5), -1 + phase * 2.4, -0.2 + 0.1 * (p.i % 3));
      } else if (p.kind === 'in') {
        m.position.set(COMPLEX_X.atpasa + 0.12 * ((p.i % 3) - 1), 1.4 - phase * 2.2, 0.1 * ((p.i % 2) - 0.5));
      } else {
        m.position.set(COMPLEX_X.atpasa + 0.4 + phase * 1.2, -0.9 - phase * 0.8, 0.2 * (p.i % 2));
      }
    });
  });
  return (
    <>
      {groups.map((p, k) => (
        <mesh key={`${p.kind}-${p.i}`} ref={(el) => { refs.current[k] = el; }}>
          <sphereGeometry args={[p.kind === 'atp' ? 0.11 : p.kind === 'e' ? 0.07 : 0.09, 10, 10]} />
          <meshStandardMaterial color={p.kind === 'e' ? '#22d3ee' : p.kind === 'atp' ? '#fde047' : '#f43f5e'} emissive={p.kind === 'e' ? '#22d3ee' : p.kind === 'atp' ? '#facc15' : '#f43f5e'} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </>
  );
}

function Labels() {
  const ids = Object.keys(COMPLEX_X) as (keyof typeof COMPLEX_X)[];
  // Las etiquetas HTML se montan un fotograma después del lienzo: si se montan a la vez,
  // la primera puede perderse porque el contenedor del Canvas aún no está enlazado.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  if (!ready) return null;
  return (
    <group>
      {ids.map((id) => (
        <Html key={id} position={[COMPLEX_X[id], id === 'cytc' ? 0.8 : id === 'q' ? -0.35 : id === 'atpasa' ? 0.55 : 0.85, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-white">{LABEL[id]}</span>
        </Html>
      ))}
      <Html position={[0, 1.75, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><span className="text-[11px] font-semibold whitespace-nowrap text-amber-400">Espacio intermembrana (H⁺ alto)</span></Html>
      <Html position={[-0.8, -1.6, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><span className="text-[11px] font-semibold whitespace-nowrap text-violet-300">Matriz (H⁺ bajo)</span></Html>
    </group>
  );
}

function Mitochondrion(props: Props) {
  const seg = props.lowPower ? 12 : 32;
  const outer = useHighlight('externa', props.selected, props.step);
  const inner = useHighlight('interna', props.selected, props.step);
  const matrix = useHighlight('matriz', props.selected, props.step);
  const ims = useHighlight('imm', props.selected, props.step);
  const crest = useHighlight('crestas', props.selected, props.step);
  const crestX = props.lowPower ? [-4, 4] : [-5.2, -3.8, 3.8, 5.2];
  return (
    <group>
      {/* Cuerpo esquemático: membranas externa e interna como cápsulas concéntricas, abiertas en la zona de corte. */}
      <Selectable id="externa" onSelect={props.onSelect}>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, -1.6]}>
          <capsuleGeometry args={[2.3, 9, 8, seg]} />
          <meshStandardMaterial color="#94a3b8" transparent opacity={0.16 * outer.opacity + (props.selected === 'externa' ? 0.2 : 0)} emissive={outer.emissive} emissiveIntensity={outer.emissiveIntensity} depthWrite={false} />
        </mesh>
      </Selectable>
      <Selectable id="imm" onSelect={props.onSelect}>
        <mesh position={[0, 1.15, -0.2]}>
          <boxGeometry args={[7.5, 0.9, 0.6]} />
          <meshStandardMaterial color="#fbbf24" transparent opacity={0.12 + (props.selected === 'imm' || props.step.focus.includes('imm') ? 0.18 : 0)} emissive={ims.emissive} emissiveIntensity={ims.emissiveIntensity * 0.5} depthWrite={false} />
        </mesh>
      </Selectable>
      <Selectable id="matriz" onSelect={props.onSelect}>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, -0.2, -1.6]}>
          <capsuleGeometry args={[1.9, 8.4, 8, seg]} />
          <meshStandardMaterial color="#a78bfa" transparent opacity={0.12 + (props.selected === 'matriz' || props.step.focus.includes('matriz') ? 0.12 : 0)} emissive={matrix.emissive} emissiveIntensity={matrix.emissiveIntensity * 0.4} depthWrite={false} />
        </mesh>
      </Selectable>
      {/* Crestas secundarias */}
      <Selectable id="crestas" onSelect={props.onSelect}>
        {crestX.map((x) => (
          <mesh key={x} position={[x, 0.2, -1.6]}>
            <boxGeometry args={[0.25, 3, 2.6]} />
            <meshStandardMaterial color="#3b82f6" transparent opacity={0.55 * crest.opacity} emissive={crest.emissive} emissiveIntensity={crest.emissiveIntensity} />
          </mesh>
        ))}
      </Selectable>
      {/* Cresta destacada ampliada (membrana interna) donde se colocan los complejos */}
      <Selectable id="interna" onSelect={props.onSelect}>
        <mesh>
          <boxGeometry args={[7.5, 0.22, 1.2]} />
          <meshStandardMaterial color="#60a5fa" transparent opacity={0.85 * inner.opacity} emissive={inner.emissive} emissiveIntensity={inner.emissiveIntensity} />
        </mesh>
      </Selectable>
      <Complex id="c1" props={props} size={[0.3, 0.5, 0]} seg={seg} />
      <Complex id="c2" props={props} size={[0.22, 0.15, 0]} seg={seg} />
      <Complex id="q" props={props} size={[0.13, 0, 0]} seg={seg} />
      <Complex id="c3" props={props} size={[0.28, 0.35, 0]} seg={seg} />
      <Complex id="cytc" props={props} size={[0.14, 0, 0]} seg={seg} />
      <Complex id="c4" props={props} size={[0.26, 0.3, 0]} seg={seg} />
      <AtpSynthase props={props} seg={seg} />
      <Particles step={props.step} animate={props.animate} lowPower={props.lowPower} />
      {props.showLabels && <Labels />}
    </group>
  );
}

/** En pantallas verticales (móvil) aleja la cámara para que quepa toda la cresta. */
function ResponsiveCamera() {
  const camera = useThree((st) => st.camera);
  const aspect = useThree((st) => st.size.width / Math.max(1, st.size.height));
  useEffect(() => {
    camera.position.z = aspect < 1.4 ? 7.5 * Math.min(1.8, 1.4 / Math.max(0.5, aspect)) : 7.5;
    camera.updateProjectionMatrix();
  }, [aspect, camera]);
  return null;
}

export default function MitoScene(props: Props) {
  return (
    <Canvas dpr={props.lowPower ? 1 : [1, 2]} camera={{ position: [0, 1.2, 7.5], fov: 50 }} frameloop={props.animate ? 'always' : 'demand'} gl={{ antialias: !props.lowPower, powerPreference: props.lowPower ? 'low-power' : 'default' }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      {!props.lowPower && <pointLight position={[-4, -3, 4]} intensity={0.4} />}
      <ResponsiveCamera />
      <Mitochondrion {...props} />
      <OrbitControls enablePan={false} minDistance={3.5} maxDistance={18} enableDamping={!props.lowPower} />
    </Canvas>
  );
}
