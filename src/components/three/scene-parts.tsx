"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const AQUA = "#62b6b0";
const OCEAN = "#175b64";
const IVORY = "#f4f1e8";

/* ------------------------------------------------------------------ */
/* Lattice generation                                                   */
/* ------------------------------------------------------------------ */

type LatticeData = {
  sites: { position: THREE.Vector3; species: 0 | 1 }[];
  bonds: { start: THREE.Vector3; end: THREE.Vector3 }[];
};

/**
 * Builds a face-centred cubic cluster clipped to a sphere — a readable
 * stand-in for the spinel oxide lattices this research works with.
 */
/**
 * Cached per parameter set: the hero, the page-header orb and the research
 * lattice all rebuild the same clusters on every mount otherwise, and the
 * bond search is O(n²).
 */
const latticeCache = new Map<string, LatticeData>();
function buildLattice(cells: number, a: number, radius: number): LatticeData {
  const key = `${cells}|${a}|${radius}`;
  const cached = latticeCache.get(key);
  if (cached) return cached;
  const built = computeLattice(cells, a, radius);
  latticeCache.set(key, built);
  return built;
}

function computeLattice(cells: number, a: number, radius: number): LatticeData {
  const sites: LatticeData["sites"] = [];
  const basis: [number, number, number][] = [
    [0, 0, 0],
    [0.5, 0.5, 0],
    [0.5, 0, 0.5],
    [0, 0.5, 0.5],
  ];

  for (let i = -cells; i <= cells; i++) {
    for (let j = -cells; j <= cells; j++) {
      for (let k = -cells; k <= cells; k++) {
        basis.forEach(([bx, by, bz], bi) => {
          const position = new THREE.Vector3(
            (i + bx) * a,
            (j + by) * a,
            (k + bz) * a,
          );
          if (position.length() > radius) return;
          sites.push({ position, species: bi === 0 ? 0 : 1 });
        });
      }
    }
  }

  const bonds: LatticeData["bonds"] = [];
  const cutoff = a * 0.74;
  for (let m = 0; m < sites.length; m++) {
    for (let n = m + 1; n < sites.length; n++) {
      if (sites[m].position.distanceTo(sites[n].position) < cutoff) {
        bonds.push({ start: sites[m].position, end: sites[n].position });
      }
    }
  }

  return { sites, bonds };
}

/* ------------------------------------------------------------------ */
/* Instanced atoms + bonds                                              */
/* ------------------------------------------------------------------ */

function Atoms({
  sites,
  radius,
  color,
  emissive,
  roughness = 0.14,
  opacity = 1,
  metalness = 0.92,
  iridescence = 0.35,
  envMapIntensity = 1.35,
  emissiveIntensity = 0.12,
}: {
  sites: THREE.Vector3[];
  radius: number;
  color: string;
  emissive: string;
  roughness?: number;
  opacity?: number;
  metalness?: number;
  iridescence?: number;
  envMapIntensity?: number;
  emissiveIntensity?: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    sites.forEach((position, index) => {
      dummy.position.copy(position);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [sites]);

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, Math.max(sites.length, 1)]}
      frustumCulled={false}
    >
      {/* 20×20 is indistinguishable at these on-screen sizes and roughly a
          third of the vertices of a 32×32 sphere. */}
      <sphereGeometry args={[radius, 20, 20]} />
      {/* Polished physical material: metal flake + a clearcoat lacquer, lit by
          the in-scene environment rather than by raw brightness. */}
      <meshPhysicalMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        roughness={roughness}
        metalness={metalness}
        clearcoat={1}
        clearcoatRoughness={0.06}
        reflectivity={0.75}
        iridescence={iridescence}
        iridescenceIOR={1.35}
        iridescenceThicknessRange={[120, 420]}
        envMapIntensity={envMapIntensity}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </instancedMesh>
  );
}

function Bonds({
  bonds,
  thickness,
  color,
  opacity,
}: {
  bonds: LatticeData["bonds"];
  thickness: number;
  color: string;
  opacity: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const direction = new THREE.Vector3();

    bonds.forEach(({ start, end }, index) => {
      direction.subVectors(end, start);
      const length = direction.length();
      dummy.position.copy(start).addScaledVector(direction, 0.5);
      dummy.quaternion.setFromUnitVectors(up, direction.clone().normalize());
      dummy.scale.set(1, length, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [bonds]);

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, Math.max(bonds.length, 1)]}
      frustumCulled={false}
    >
      <cylinderGeometry args={[thickness, thickness, 1, 8, 1, true]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={opacity}
        roughness={0.2}
        metalness={0.85}
        envMapIntensity={1.4}
      />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/* Crystal cluster                                                      */
/* ------------------------------------------------------------------ */

export function CrystalCluster({
  scale = 1,
  spin = 0.08,
  parallax = 0.18,
  cells = 1,
  a = 2.1,
  radius = 2.9,
  offset = [0, 0, 0],
  atomOpacity = 1,
}: {
  scale?: number;
  spin?: number;
  parallax?: number;
  cells?: number;
  a?: number;
  radius?: number;
  offset?: [number, number, number];
  atomOpacity?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.viewport.width);
  // Keep the cluster inside the frame on narrow screens.
  const fit = Math.min(1, viewportWidth / 13);
  const target: [number, number, number] = [
    offset[0] * fit,
    offset[1] * fit,
    offset[2],
  ];

  const { sites, bonds } = useMemo(
    () => buildLattice(cells, a, radius),
    [cells, a, radius],
  );

  const metalSites = useMemo(
    () => sites.filter((s) => s.species === 0).map((s) => s.position),
    [sites],
  );
  const oxygenSites = useMemo(
    () => sites.filter((s) => s.species === 1).map((s) => s.position),
    [sites],
  );

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;
    const t = state.clock.elapsedTime;
    node.rotation.y += delta * spin;
    node.rotation.x = Math.sin(t * 0.18) * 0.12;
    node.rotation.z = Math.sin(t * 0.11) * 0.05;
    // Gentle float, layered on top of the pointer parallax.
    const bob = Math.sin(t * 0.45) * 0.22;
    node.position.x +=
      (target[0] + state.pointer.x * parallax - node.position.x) * 0.04;
    node.position.y +=
      (target[1] + bob + state.pointer.y * parallax * 0.6 - node.position.y) *
      0.04;
  });

  return (
    <group ref={group} scale={scale * Math.max(0.68, fit)} position={target}>
      {/* Metal sites: polished aqua-teal alloy */}
      <Atoms
        sites={metalSites}
        radius={0.38}
        color={AQUA}
        emissive={OCEAN}
        opacity={atomOpacity}
        roughness={0.11}
        metalness={0.45}
        iridescence={0.3}
        envMapIntensity={1.8}
      />
      {/* Oxygen sites: pearl-white lacquer, lower metalness so they read as
          a different material rather than smaller copies of the same sphere */}
      <Atoms
        sites={oxygenSites}
        radius={0.16}
        color={IVORY}
        emissive="#1d4f57"
        roughness={0.1}
        metalness={0.12}
        iridescence={0.4}
        envMapIntensity={1.4}
        opacity={atomOpacity}
      />
      <Bonds bonds={bonds} thickness={0.022} color={AQUA} opacity={0.34 * atomOpacity} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Particle field                                                       */
/* ------------------------------------------------------------------ */

export function ParticleField({
  count = 420,
  spread = 16,
  size = 0.045,
  color = AQUA,
  opacity = 0.55,
  speed = 0.02,
}: {
  count?: number;
  spread?: number;
  size?: number;
  color?: string;
  opacity?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      array[i * 3] = (Math.random() - 0.5) * spread;
      array[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7;
      array[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.6 - 2;
    }
    return array;
  }, [count, spread]);

  useFrame((state, delta) => {
    const node = ref.current;
    if (!node) return;
    node.rotation.y += delta * speed;
    node.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.25;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Orbital rings — abstract nanostructure motif                         */
/* ------------------------------------------------------------------ */

export function OrbitalRings({
  radius = 3.4,
  color = AQUA,
  opacity = 0.3,
}: {
  radius?: number;
  color?: string;
  opacity?: number;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.05;
  });

  return (
    <group ref={group}>
      {[
        [0, 0, 0],
        [Math.PI / 2.6, Math.PI / 5, 0],
        [-Math.PI / 3, -Math.PI / 4, Math.PI / 6],
      ].map((rotation, index) => (
        <mesh
          key={index}
          rotation={rotation as [number, number, number]}
          frustumCulled={false}
        >
          <torusGeometry args={[radius + index * 0.35, 0.012, 8, 160]} />
          <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Lighting rigs                                                        */
/* ------------------------------------------------------------------ */

export function StudioLights({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.5 * intensity} />
      {/* Key */}
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.5 * intensity}
        color="#ffffff"
      />
      {/* Cool fill */}
      <pointLight position={[-6, -3, 2]} intensity={26 * intensity} color={OCEAN} />
      {/* Aqua kicker */}
      <pointLight position={[5, -4, -4]} intensity={20 * intensity} color={AQUA} />
      {/* Rim from behind, separates the object from the deep-teal field */}
      <spotLight
        position={[-3, 4, -7]}
        angle={0.9}
        penumbra={1}
        intensity={55 * intensity}
        color={AQUA}
      />
    </>
  );
}

/**
 * A small studio built inside the scene: soft boxes that the polished
 * materials reflect. Rendered once to a 256px cubemap — no network asset,
 * no per-frame cost.
 */
export function PolishedStudio({ intensity = 1 }: { intensity?: number }) {
  return (
    <Environment resolution={128} frames={1} background={false}>
      {/* Broad key softbox */}
      <Lightformer
        form="rect"
        intensity={2.4 * intensity}
        color="#ffffff"
        position={[4, 5, 6]}
        rotation={[-Math.PI / 5, Math.PI / 6, 0]}
        scale={[12, 7, 1]}
      />
      {/* Aqua strip — the signature reflection running across each sphere */}
      <Lightformer
        form="rect"
        intensity={3.4 * intensity}
        color={AQUA}
        position={[-6, 1.5, 3]}
        rotation={[0, Math.PI / 2.4, 0]}
        scale={[9, 2.2, 1]}
      />
      {/* Deep ocean bounce from below */}
      <Lightformer
        form="rect"
        intensity={1.5 * intensity}
        color={OCEAN}
        position={[0, -6, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[12, 8, 1]}
      />
      {/* Tight rim behind */}
      <Lightformer
        form="ring"
        intensity={3 * intensity}
        color="#d8efec"
        position={[-2, 3, -8]}
        scale={5}
      />
      {/* Second aqua panel, camera side — gives the spheres a long highlight */}
      <Lightformer
        form="rect"
        intensity={2 * intensity}
        color="#8fd3cd"
        position={[3, -2, 7]}
        rotation={[0, -Math.PI / 8, 0]}
        scale={[7, 5, 1]}
      />
      {/* Ambient shell. Polished metal mostly reflects this, so it has to
          carry real colour rather than near-black. */}
      <mesh scale={30}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#2a6c7a" side={THREE.BackSide} />
      </mesh>
    </Environment>
  );
}

/* ------------------------------------------------------------------ */
/* Responsive scale helper                                              */
/* ------------------------------------------------------------------ */

export function useResponsiveScale(base = 1) {
  const { viewport } = useThree();
  return Math.min(base, (base * viewport.width) / 9);
}
