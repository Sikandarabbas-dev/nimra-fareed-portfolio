"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Shared R3F wrapper.
 *
 * - Mounts only once the container is close to the viewport.
 * - Skips WebGL entirely when the device lacks it or the visitor has asked
 *   for reduced motion; the `fallback` is shown instead.
 * - Caps device pixel ratio so phones stay smooth.
 */
/** WebGL + motion-preference probe, cached for the life of the page. */
let support: boolean | null = null;
function detectSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (support !== null) return support;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hasWebGL = false;
  try {
    const canvas = document.createElement("canvas");
    hasWebGL = Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
    );
  } catch {
    hasWebGL = false;
  }
  support = hasWebGL && !reduce;
  return support;
}

export function Canvas3D({
  children,
  fallback,
  className = "",
  camera = { position: [0, 0, 9] as [number, number, number], fov: 42 },
  dpr = [1, 1.6] as [number, number],
  interactive = false,
  eager = false,
}: {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  dpr?: [number, number];
  interactive?: boolean;
  /** Skip the viewport gate — for scenes that are above the fold. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  // Resolved during the first render rather than in an effect, so an eager
  // scene paints on the very first frame after its chunk arrives.
  const [enabled] = useState<boolean>(detectSupport);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const showCanvas = enabled && visible;

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {showCanvas ? (
        <Canvas
          camera={camera}
          dpr={dpr}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            // Nothing reads the buffer back, and skipping the depth/stencil
            // copy on present saves work every frame.
            preserveDrawingBuffer: false,
            stencil: false,
          }}
          style={{ pointerEvents: interactive ? "auto" : "none" }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
