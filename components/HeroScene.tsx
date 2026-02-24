"use client";

import { Canvas } from "@react-three/fiber";
import { HeroArc } from "./HeroArc";

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <HeroArc />
      </Canvas>
    </div>
  );
}
