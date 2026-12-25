"use client";

import { Canvas3D } from "./Canvas3D";
import {
  CrystalCluster,
  OrbitalRings,
  ParticleField,
  PolishedStudio,
  StudioLights,
} from "./scene-parts";

/** Static gradient shown when WebGL is unavailable or motion is reduced. */
function HeroFallback() {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(98,182,176,0.34),rgba(23,91,100,0.12)_52%,transparent_72%)] blur-xl" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-soft-aqua/25" />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-soft-aqua/15" />
    </div>
  );
}

export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <Canvas3D
      className={`absolute inset-0 ${className}`}
      fallback={<HeroFallback />}
      camera={{ position: [0, 0, 13], fov: 40 }}
      eager
    >
      <PolishedStudio />
      <StudioLights intensity={0.95} />
      <CrystalCluster
        scale={0.78}
        offset={[3.6, 0.6, 0]}
        atomOpacity={0.96}
        radius={2.7}
      />
      <OrbitalRings radius={4.4} opacity={0.16} />
      <ParticleField count={340} spread={22} opacity={0.45} />
    </Canvas3D>
  );
}

/** Compact decorative orb used in page headers and preview panels. */
export function NanoOrb({
  className = "",
  spin = 0.12,
  particles = 160,
}: {
  className?: string;
  spin?: number;
  particles?: number;
}) {
  return (
    <Canvas3D
      className={`absolute inset-0 ${className}`}
      fallback={<HeroFallback />}
      camera={{ position: [0, 0, 13], fov: 38 }}
      dpr={[1, 1.35]}
      eager
    >
      <PolishedStudio intensity={0.8} />
      <StudioLights intensity={0.8} />
      <CrystalCluster
        scale={0.72}
        spin={spin}
        parallax={0.08}
        radius={2.5}
        atomOpacity={0.85}
      />
      <ParticleField count={particles} spread={16} opacity={0.4} />
    </Canvas3D>
  );
}
