"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Glowing orange arc line for the hero.
 * Replace this with your own arc asset/geometry if you provide one.
 */
export function HeroArc() {
  const materialRef = useRef<THREE.LineBasicMaterial>(null);

  const { positions, glowPositions } = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-2.5, -0.3, 0),
      new THREE.Vector3(0, 0.5, 0),
      new THREE.Vector3(2.5, -0.3, 0)
    );
    const pts = curve.getPoints(64);
    const positions = new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]));
    return { positions, glowPositions: positions };
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.opacity =
        0.85 + Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <group position={[0, 0.2, 0]} scale={[1.2, 1.2, 1]}>
      {/* Glow layer */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={glowPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          ref={materialRef}
          color="#f97316"
          transparent
          opacity={0.9}
          linewidth={1}
        />
      </line>
      {/* Core bright line – orange to orange-red gradient feel via brighter core */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ff8c42" />
      </line>
    </group>
  );
}
