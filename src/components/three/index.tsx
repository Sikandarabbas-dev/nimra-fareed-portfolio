"use client";

import dynamic from "next/dynamic";

/**
 * Three.js is loaded in its own async chunk so it never blocks first paint.
 * Each scene renders a lightweight placeholder until the chunk arrives, and
 * Canvas3D itself refuses to mount when WebGL is missing or motion is reduced.
 */

const Placeholder = () => (
  <div className="absolute inset-0">
    <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(98,182,176,0.26),transparent_70%)] blur-lg" />
  </div>
);

export const HeroScene = dynamic(
  () => import("./scenes").then((m) => m.HeroScene),
  { ssr: false, loading: Placeholder },
);

export const NanoOrb = dynamic(
  () => import("./scenes").then((m) => m.NanoOrb),
  { ssr: false, loading: Placeholder },
);

export const InteractiveLattice = dynamic(
  () => import("./lattice-scene").then((m) => m.InteractiveLattice),
  { ssr: false, loading: Placeholder },
);
