/**
 * Renders the footer background: an abstract macro study of a nanomaterial
 * lattice — depth-of-field spheres, bond filaments, light pools and film grain,
 * in the site's deep-teal / aqua palette. No people, no third-party imagery.
 *
 * Run with: npm run footer-image
 */
import { createCanvas } from "canvas";
import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const W = 2400;
const H = 1000;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "images");

const DEEP = [16, 44, 53];
const OCEAN = [23, 91, 100];
const AQUA = [98, 182, 176];

const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

// Deterministic pseudo-random so the image is reproducible.
let seed = 20260425;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const between = (a, b) => a + rand() * (b - a);

const canvas = createCanvas(W, H);
const ctx = canvas.getContext("2d");

/* ---------- base ---------- */
ctx.fillStyle = rgba(DEEP, 1);
ctx.fillRect(0, 0, W, H);

/* ---------- deep atmospheric light pools ---------- */
const pools = [
  { x: W * 0.16, y: H * 0.26, r: W * 0.42, c: OCEAN, a: 0.55 },
  { x: W * 0.74, y: H * 0.72, r: W * 0.38, c: OCEAN, a: 0.4 },
  { x: W * 0.52, y: H * 0.1, r: W * 0.3, c: AQUA, a: 0.16 },
  { x: W * 0.93, y: H * 0.2, r: W * 0.22, c: AQUA, a: 0.12 },
];
for (const p of pools) {
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
  g.addColorStop(0, rgba(p.c, p.a));
  g.addColorStop(1, rgba(p.c, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

/* ---------- lattice: build sites in a loose 3D cloud ---------- */
const sites = [];
const COUNT = 150;
for (let i = 0; i < COUNT; i++) {
  // z in [0,1]: 0 = far (small, dim, soft), 1 = near (large, bright, softest)
  const z = rand();
  sites.push({
    x: between(-0.1, 1.1) * W,
    y: between(-0.15, 1.15) * H,
    z,
    metal: rand() > 0.55,
  });
}
sites.sort((a, b) => a.z - b.z);

/* ---------- bond filaments between nearby sites ---------- */
ctx.lineCap = "round";
for (let i = 0; i < sites.length; i++) {
  for (let j = i + 1; j < sites.length; j++) {
    const a = sites[i];
    const b = sites[j];
    if (Math.abs(a.z - b.z) > 0.16) continue;
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > W * 0.085) continue;
    const depth = (a.z + b.z) / 2;
    ctx.strokeStyle = rgba(AQUA, 0.03 + depth * 0.1);
    ctx.lineWidth = 1 + depth * 2.6;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}

/* ---------- spheres with specular highlight and depth-of-field ---------- */
function sphere(x, y, r, body, highlight, alpha, blur) {
  // Soft halo stands in for optical bloom / out-of-focus falloff.
  const halo = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * (1 + blur * 2.4));
  halo.addColorStop(0, rgba(body, alpha * 0.5));
  halo.addColorStop(1, rgba(body, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * (1 + blur * 2.4), 0, Math.PI * 2);
  ctx.fill();

  // Body: lit from upper left.
  const g = ctx.createRadialGradient(
    x - r * 0.38,
    y - r * 0.42,
    r * 0.06,
    x,
    y,
    r,
  );
  g.addColorStop(0, rgba(highlight, alpha));
  g.addColorStop(0.42, rgba(body, alpha * 0.95));
  g.addColorStop(1, rgba(DEEP, alpha * 0.9));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Rim light along the lower right.
  const rim = ctx.createRadialGradient(
    x + r * 0.5,
    y + r * 0.55,
    r * 0.1,
    x,
    y,
    r * 1.05,
  );
  rim.addColorStop(0, rgba(AQUA, alpha * 0.4));
  rim.addColorStop(0.7, rgba(AQUA, 0));
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Tight specular dot.
  if (blur < 0.35) {
    const s = ctx.createRadialGradient(
      x - r * 0.4,
      y - r * 0.45,
      0,
      x - r * 0.4,
      y - r * 0.45,
      r * 0.3,
    );
    s.addColorStop(0, `rgba(244, 241, 232, ${alpha * 0.75})`);
    s.addColorStop(1, "rgba(244, 241, 232, 0)");
    ctx.fillStyle = s;
    ctx.beginPath();
    ctx.arc(x - r * 0.4, y - r * 0.45, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (const s of sites) {
  // Focal plane sits around z = 0.62; everything else softens.
  const blur = Math.min(1, Math.abs(s.z - 0.62) * 2.3);
  const r = 5 + s.z * s.z * 70;
  const alpha = 0.2 + s.z * 0.5;
  if (s.metal) {
    sphere(s.x, s.y, r, OCEAN, AQUA, alpha, blur);
  } else {
    sphere(s.x, s.y, r * 0.55, [120, 150, 152], [222, 236, 233], alpha * 0.9, blur);
  }
}

/* ---------- atmospheric haze ---------- */
const haze = ctx.createLinearGradient(0, 0, 0, H);
haze.addColorStop(0, rgba(DEEP, 0.55));
haze.addColorStop(0.45, rgba(DEEP, 0.3));
haze.addColorStop(1, rgba(DEEP, 0.72));
ctx.fillStyle = haze;
ctx.fillRect(0, 0, W, H);

/* ---------- vignette ---------- */
const vig = ctx.createRadialGradient(
  W * 0.5,
  H * 0.45,
  H * 0.25,
  W * 0.5,
  H * 0.5,
  W * 0.72,
);
vig.addColorStop(0, "rgba(0,0,0,0)");
vig.addColorStop(1, "rgba(6, 20, 25, 0.78)");
ctx.fillStyle = vig;
ctx.fillRect(0, 0, W, H);

/* ---------- film grain ---------- */
const image = ctx.getImageData(0, 0, W, H);
const data = image.data;
for (let i = 0; i < data.length; i += 4) {
  const n = (rand() - 0.5) * 11;
  data[i] = Math.max(0, Math.min(255, data[i] + n));
  data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
  data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
}
ctx.putImageData(image, 0, 0);

await mkdir(out, { recursive: true });
await writeFile(
  path.join(out, "footer-nanomaterial.jpg"),
  canvas.toBuffer("image/jpeg", { quality: 0.86 }),
);
console.log("wrote public/images/footer-nanomaterial.jpg");
