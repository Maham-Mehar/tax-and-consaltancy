"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Center, Environment, Lightformer, Text3D } from "@react-three/drei";
import { CanvasTexture, RepeatWrapping } from "three";
import type { Group } from "three";
import { COIN, STAGE_FOCUS, STAGE_H, STAGE_W } from "./hero-stage";

const FONT = "/fonts/helvetiker_bold.typeface.json";
/** half thickness of the coin body (radius = 1): thick enough to read as a solid 3D coin */
const FACE_Z = 0.17;

/** Reeded (milled) edge: fine ridges around the rim, used as a bump map. */
function createReedTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 4;
  const ctx = canvas.getContext("2d")!;
  for (let x = 0; x < canvas.width; x++) {
    const v = Math.round(128 + Math.sin((x / canvas.width) * Math.PI * 2 * 120) * 120);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, 0, 1, canvas.height);
  }
  const tex = new CanvasTexture(canvas);
  tex.wrapS = RepeatWrapping;
  return tex;
}

function DollarSign({ back = false }: { back?: boolean }) {
  return (
    <Center
      position={[0, 0, back ? -(FACE_Z + 0.025) : FACE_Z + 0.025]}
      rotation={[0, back ? Math.PI : 0, 0]}
    >
      <Text3D
        font={FONT}
        size={0.9}
        height={0.035}
        curveSegments={16}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.03}
        bevelSegments={4}
      >
        $
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.05} envMapIntensity={3.2} emissive="#ffffff" emissiveIntensity={0.18} />
      </Text3D>
    </Center>
  );
}

/**
 * Maps scene fractions (fx, fy of the cover-fitted background) to world units at z=0.
 * Returns [x, y, unit] where unit = world size of the background height.
 */
function useStageMap() {
  const { camera, viewport, size } = useThree();
  return (fx: number, fy: number) => {
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    // the background image is drawn with object-fit: cover at STAGE_FOCUS; match it
    const scale = Math.max(size.width / STAGE_W, size.height / STAGE_H);
    const sw = STAGE_W * scale;
    const sh = STAGE_H * scale;
    const px = (size.width - sw) * STAGE_FOCUS.x + fx * sw;
    const py = (size.height - sh) * STAGE_FOCUS.y + fy * sh;
    const worldPerPx = vp.height / size.height;
    return [(px - size.width / 2) * worldPerPx, -(py - size.height / 2) * worldPerPx, sh * worldPerPx] as const;
  };
}

function Coin({ animate }: { animate: boolean }) {
  const outer = useRef<Group>(null);
  const inner = useRef<Group>(null);
  const t = useRef(0);
  const map = useStageMap();
  const reed = useMemo(() => createReedTexture(), []);

  useFrame((_, delta) => {
    if (!outer.current || !inner.current) return;
    const [x, y, unit] = map(COIN.fx, COIN.fy);
    const s = COIN.r * unit;

    if (animate) t.current += delta;
    const time = t.current;

    // fixed at its spot: only the coin turns and floats
    outer.current.position.set(x, y, 0);
    outer.current.scale.setScalar(s);
    // continuous 360° turn about the vertical axis (~11 s a turn), upright, with a subtle float
    inner.current.rotation.y = -0.6 + time * 0.56;
    inner.current.rotation.x = Math.sin(time * 0.5) * 0.04;
    inner.current.position.y = Math.sin(time * 0.9) * 0.06;
  });

  return (
    <group ref={outer}>
      <group ref={inner}>
        {/* body: cylinder turned so its faces look at the camera */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1, 1, FACE_Z * 2, 192, 1]} />
          <meshStandardMaterial
            attach="material-0"
            color="#e6e9f1"
            metalness={1}
            roughness={0.18}
            bumpMap={reed}
            bumpScale={1.4}
            envMapIntensity={2.2}
          />
          <meshStandardMaterial attach="material-1" color="#bcc3d4" metalness={1} roughness={0.14} envMapIntensity={1.8} />
          <meshStandardMaterial attach="material-2" color="#bcc3d4" metalness={1} roughness={0.14} envMapIntensity={1.8} />
        </mesh>
        {/* rounded outer rim, front and back: catches the light on the coin's edge */}
        {[1, -1].map((side) => (
          <mesh key={`rim${side}`} position={[0, 0, side * (FACE_Z - 0.03)]}>
            <torusGeometry args={[0.965, 0.05, 20, 160]} />
            <meshStandardMaterial color="#f4f6fb" metalness={1} roughness={0.06} envMapIntensity={2.8} />
          </mesh>
        ))}
        {/* raised inner rim, front and back */}
        {[1, -1].map((side) => (
          <mesh key={side} position={[0, 0, side * FACE_Z]}>
            <torusGeometry args={[0.87, 0.04, 16, 128]} />
            <meshStandardMaterial color="#eef2fb" metalness={1} roughness={0.12} envMapIntensity={2} />
          </mesh>
        ))}
        <Suspense fallback={null}>
          <DollarSign />
          <DollarSign back />
        </Suspense>
      </group>
      <Orbit animate={animate} />
    </group>
  );
}

/** Orbit rings, in coin radii: radius, line thickness, colour. */
const RINGS = [
  { r: 2.2, tube: 0.018, color: "#cfe0ff" },
  { r: 1.85, tube: 0.014, color: "#7fa8ff" },
] as const;

/** The original four glass bubbles, in coin radii: x, y, radius, breathing speed and phase. */
const BUBBLES = [
  { x: -1.39, y: 0.71, r: 0.1, pulse: 1.1, phase: 0 },
  { x: -1.87, y: 0.06, r: 0.12, pulse: 0.9, phase: 1.6 },
  { x: 1.68, y: -0.61, r: 0.11, pulse: 1.25, phase: 3.1 },
  { x: 1.13, y: -1.16, r: 0.1, pulse: 1.0, phase: 4.4 },
] as const;

/**
 * Two glowing orbit rings around the coin (top half behind it, bottom half in front) and the
 * four glass bubbles, all fixed in place; the bubbles gently grow and shrink.
 */
function Orbit({ animate }: { animate: boolean }) {
  const bubbles = useRef<(Group | null)[]>([]);
  const t = useRef(0);

  useFrame((_, delta) => {
    if (animate) t.current += delta;
    const time = t.current;
    BUBBLES.forEach((b, i) => {
      const g = bubbles.current[i];
      if (g) g.scale.setScalar(1 + Math.sin(time * b.pulse + b.phase) * 0.3);
    });
  });

  return (
    <group>
      <group position={[0, -0.26, 0]} rotation={[0, 0, 0.32]}>
        <group rotation={[-1.33, 0, 0]}>
          {RINGS.map((ring) => (
            <group key={ring.r}>
              <mesh>
                <torusGeometry args={[ring.r, ring.tube, 12, 200]} />
                <meshBasicMaterial color={ring.color} toneMapped={false} />
              </mesh>
              {/* soft glow around the line */}
              <mesh>
                <torusGeometry args={[ring.r, ring.tube * 3, 12, 200]} />
                <meshBasicMaterial color="#5b86ff" transparent opacity={0.22} depthWrite={false} toneMapped={false} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
      {BUBBLES.map((b, i) => (
        <group
          key={i}
          position={[b.x, b.y, 0.3]}
          ref={(el) => {
            bubbles.current[i] = el;
          }}
        >
          {/* clear glass body */}
          <mesh>
            <sphereGeometry args={[b.r, 32, 32]} />
            <meshStandardMaterial color="#6f8fff" metalness={0.2} roughness={0.05} transparent opacity={0.14} depthWrite={false} />
          </mesh>
          {/* lit rim */}
          <mesh>
            <torusGeometry args={[b.r, b.r * 0.07, 8, 48]} />
            <meshBasicMaterial color="#b9cfff" transparent opacity={0.85} toneMapped={false} />
          </mesh>
          {/* specular highlight */}
          <mesh position={[-b.r * 0.38, b.r * 0.38, b.r * 0.8]}>
            <sphereGeometry args={[b.r * 0.16, 12, 12]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#9aa0b8"]} />
      {/* big soft key behind the camera: what the polished faces mirror -> bright silver */}
      <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, 1.5, 8]} scale={[10, 5, 1]} />
      {/* diagonal shine streak across the faces */}
      <Lightformer form="rect" intensity={6} color="#ffffff" position={[-1.5, 0, 7]} rotation={[0, 0, -0.7]} scale={[0.7, 12, 1]} />
      {/* darker band low behind the camera for contrast in the mirror */}
      <Lightformer form="rect" intensity={0.15} color="#3a3f5c" position={[0, -4, 7]} scale={[12, 3, 1]} />
      {/* vertical beam, upper right */}
      <Lightformer form="rect" intensity={8} color="#ffffff" position={[3, 4, 2]} scale={[2, 8, 1]} />
      {/* top strip and right fill for chrome contrast */}
      <Lightformer form="rect" intensity={4} color="#ffffff" position={[-2, 3, 4]} scale={[6, 0.6, 1]} />
      <Lightformer form="rect" intensity={3} color="#dfe6ff" position={[4, -1, 3]} scale={[0.8, 5, 1]} />
      {/* cyan bounce from the floor */}
      <Lightformer form="rect" intensity={1.6} color="#bfeaff" position={[0, -3, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 1.5, 1]} />
      {/* electric-blue ambience */}
      <Lightformer form="ring" intensity={0.4} color="#6f7fff" position={[0, 0, -6]} scale={6} />
    </Environment>
  );
}

export function HeroCoinScene({ animate = true }: { animate?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} color="#c4c9e6" />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-3, 1, 3]} intensity={10} color="#cfeeff" distance={12} decay={2} />
      <pointLight position={[1, -2.5, 2]} intensity={10} color="#dce4ff" distance={8} decay={2} />
      {/* electric-blue rim and cyan kicker */}
      <pointLight position={[3, 0.5, -1.5]} intensity={14} color="#3d7bff" distance={10} decay={2} />
      <pointLight position={[-2.5, -1.5, 2]} intensity={6} color="#33d6ff" distance={9} decay={2} />
      <Coin animate={animate} />
      <StudioEnvironment />
    </>
  );
}
