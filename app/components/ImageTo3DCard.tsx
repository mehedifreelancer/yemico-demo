"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Gltf, OrbitControls, Resize } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  name: string;
  price: number;
  image?: string; // jemon "/apple.png"
  model?: string; // AI diye banano .glb, jemon "/apple.glb"
};

const GRID = 192;

// chobi theke fola (inflated) 3D shape banay
function build(img: HTMLImageElement) {
  const scale = 512 / Math.max(img.width, img.height);
  const w = Math.round(img.width * scale) + 8;
  const h = Math.round(img.height * scale) + 8;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 4, 4, w - 8, h - 8);

  // kinar theke shada background muche fela
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  const seen = new Uint8Array(w * h);
  const stack: number[] = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const p = stack.pop()!;
    if (seen[p]) continue;
    seen[p] = 1;
    const i = p * 4;
    const empty = px[i + 3] < 20 || Math.min(px[i], px[i + 1], px[i + 2]) > 238;
    if (!empty) continue;
    px[i + 3] = 0;
    if (p % w > 0) stack.push(p - 1);
    if (p % w < w - 1) stack.push(p + 1);
    if (p >= w) stack.push(p - w);
    if (p < w * (h - 1)) stack.push(p + w);
  }
  ctx.putImageData(data, 0, 0);

  // protita point kinar theke koto dure
  const n = GRID + 1;
  const d = new Float32Array(n * n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const p =
        Math.round((y / GRID) * (h - 1)) * w + Math.round((x / GRID) * (w - 1));
      d[y * n + x] = px[p * 4 + 3] > 127 ? 1e6 : 0;
    }
  const width = (2.4 * w) / Math.max(w, h);
  const height = (2.4 * h) / Math.max(w, h);
  const cx = width / GRID;
  const cy = height / GRID;
  const diag = Math.hypot(cx, cy);
  const relax = (x: number, y: number, s: number) => {
    const i = y * n + x;
    if (x - s >= 0 && x - s < n) d[i] = Math.min(d[i], d[i - s] + cx);
    if (y - s >= 0 && y - s < n) {
      d[i] = Math.min(d[i], d[i - s * n] + cy);
      for (const dx of [-1, 1])
        if (x + dx >= 0 && x + dx < n)
          d[i] = Math.min(d[i], d[i - s * n + dx] + diag);
    }
  };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) relax(x, y, 1);
  for (let y = n - 1; y >= 0; y--)
    for (let x = n - 1; x >= 0; x--) relax(x, y, -1);

  const max = d.reduce((a, b) => Math.max(a, b), 0);
  const geometry = new THREE.PlaneGeometry(width, height, GRID, GRID);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++)
    pos.setZ(i, Math.sqrt(d[i] * (2 * max - d[i])) * 0.8);
  geometry.computeVertexNormals();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { geometry, texture };
}

function Inflated({ src }: { src: string }) {
  const [shape, setShape] = useState<ReturnType<typeof build>>();

  useEffect(() => {
    let live = true;
    let made: ReturnType<typeof build> | undefined;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (live) setShape((made = build(img)));
    };
    img.src = src;
    return () => {
      live = false;
      made?.geometry.dispose();
      made?.texture.dispose();
    };
  }, [src]);

  if (!shape) return null;

  // samner ar pichoner dui pith
  return (
    <>
      {[1, -1].map((z) => (
        <mesh key={z} geometry={shape.geometry} scale={[1, 1, z]}>
          <meshStandardMaterial
            map={shape.texture}
            alphaTest={0.5}
            side={THREE.DoubleSide}
            roughness={0.55}
          />
        </mesh>
      ))}
    </>
  );
}

export default function ImageTo3DCard({ name, price, image, model }: Props) {
  const [picked, setPicked] = useState<string>();
  const src = picked ?? image;

  useEffect(
    () => () => {
      if (picked) URL.revokeObjectURL(picked);
    },
    [picked],
  );

  return (
    <article className="w-full max-w-sm overflow-hidden rounded-3xl bg-neutral-900 text-white shadow-2xl">
      <div className="relative h-80 cursor-grab bg-neutral-800 active:cursor-grabbing">
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 40 }}
          aria-label={`${name} 3D view`}
        >
          <ambientLight intensity={1.6} />
          <directionalLight position={[3, 4, 5]} intensity={1.4} />
          <directionalLight position={[-3, 2, -5]} intensity={1.4} />
          <Suspense fallback={null}>
            {model && !picked ? (
              <Center>
                <Resize scale={2.4}>
                  <Gltf src={model} />
                </Resize>
              </Center>
            ) : (
              src && <Inflated key={src} src={src} />
            )}
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate />
        </Canvas>
        {!src && !model && (
          <p className="pointer-events-none absolute inset-0 grid place-items-center text-neutral-400">
            Nicher button diye chobi din
          </p>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between text-xl font-bold">
          <h2>{name}</h2>
          <span>${price.toFixed(2)}</span>
        </div>
        <label className="block cursor-pointer rounded-xl bg-amber-400 py-2 text-center font-semibold text-neutral-900 hover:bg-amber-300">
          Chobi bachun
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setPicked(URL.createObjectURL(file));
            }}
          />
        </label>
      </div>
    </article>
  );
}
