"use client";

import {
  Points,
  PointMaterial,
  type PointsInstancesProps,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useState, useRef, Suspense, useMemo } from "react";
import type { Points as PointsType } from "three";

export const StarBackground = (props: PointsInstancesProps) => {
  const ref = useRef<PointsType | null>(null);
  
  const sphere = useMemo(() => {
    try {
      const positions = random.inSphere(new Float32Array(5000), { radius: 1.2 }) as Float32Array;
      
      // Validate positions and replace NaN values
      for (let i = 0; i < positions.length; i++) {
        if (isNaN(positions[i]) || !isFinite(positions[i])) {
          positions[i] = (Math.random() - 0.5) * 2.4; // Random value between -1.2 and 1.2
        }
      }
      
      return positions;
    } catch (error) {
      console.warn("Error generating star positions, using fallback:", error);
      
      // Fallback: manually generate positions
      const fallbackPositions = new Float32Array(5000);
      for (let i = 0; i < 5000; i += 3) {
        const radius = Math.random() * 1.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        fallbackPositions[i] = radius * Math.sin(phi) * Math.cos(theta);
        fallbackPositions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
        fallbackPositions[i + 2] = radius * Math.cos(phi);
      }
      
      return fallbackPositions;
    }
  }, []);

  useFrame((_state, delta) => {
    if (ref.current && isFinite(delta)) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        stride={3}
        positions={sphere}
        frustumCulled
        {...props}
      >
        <PointMaterial
          transparent
          color="#fff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => (
  <div className="w-full h-auto fixed inset-0 -z-10">
    <Canvas 
      camera={{ position: [0, 0, 1] }}
      onCreated={({ gl }) => {
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }}
    >
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);
