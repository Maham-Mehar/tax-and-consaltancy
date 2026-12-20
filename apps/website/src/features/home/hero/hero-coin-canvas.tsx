"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { HeroCoinScene } from "./hero-coin-scene";
import { HeroCoinFallback } from "./hero-coin-fallback";

function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl") ?? canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

type HeroCoinCanvasProps = {
  variant?: "column" | "fullBleed";
};

export function HeroCoinCanvas({ variant = "fullBleed" }: HeroCoinCanvasProps) {
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  const shellClass =
    variant === "fullBleed"
      ? "pointer-events-none absolute inset-0 h-full w-full"
      : "relative h-full min-h-[320px] w-full lg:min-h-full";

  if (webgl === null) {
    return null;
  }

  if (!webgl) {
    return (
      <div className={shellClass} aria-hidden>
        <HeroCoinFallback reducedMotion={Boolean(reduced)} variant={variant} />
      </div>
    );
  }

  return (
    <div className={shellClass} aria-hidden>
      <Canvas
        className="h-full w-full"
        style={{ background: "transparent" }}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 12], fov: 18, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          premultipliedAlpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          scene.background = null;
        }}
      >
        <HeroCoinScene animate={!reduced} />
      </Canvas>
    </div>
  );
}