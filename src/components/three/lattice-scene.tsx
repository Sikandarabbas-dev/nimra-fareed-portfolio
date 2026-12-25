"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas3D } from "./Canvas3D";
import {
  CrystalCluster,
  OrbitalRings,
  PolishedStudio,
  StudioLights,
} from "./scene-parts";

/**
 * Drag-to-rotate lattice used on the Research page.
 * Falls back to a static diagram when WebGL or motion is unavailable.
 */
export function InteractiveLattice({ className = "" }: { className?: string }) {
  return (
    <Canvas3D
      className={`absolute inset-0 ${className}`}
      interactive
      camera={{ position: [0, 0, 9.5], fov: 42 }}
      fallback={
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative h-56 w-56">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(98,182,176,0.3),transparent_70%)]" />
            <div className="absolute inset-6 rounded-full border border-ocean-teal/25" />
            <div className="absolute inset-14 rounded-full border border-ocean-teal/20" />
            <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocean-teal/70" />
          </div>
        </div>
      }
    >
      <PolishedStudio intensity={0.9} />
      <StudioLights />
      <CrystalCluster scale={1} spin={0.05} parallax={0} />
      <OrbitalRings radius={3.9} opacity={0.18} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
        rotateSpeed={0.5}
        makeDefault
      />
    </Canvas3D>
  );
}
