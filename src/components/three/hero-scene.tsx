"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import FloatingMesh from "./floating-mesh";
import SceneLights from "./scene-lights";

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <Suspense fallback={null}>
        <SceneLights />
        <FloatingMesh />
      </Suspense>
    </Canvas>
  );
}
