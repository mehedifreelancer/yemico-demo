"use client";
/* eslint-disable @next/next/no-img-element -- baire theke asha spin frame, sadharon <img> ichchhakrito */

// Ashol chobi diye 360 spin: N ta photo pala kore dekhay.
// Drag / swipe / arrow key e ghore, nijer theke-o aste aste ghore.

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { spinFrames, type Product, type Spin } from "../data/products";

const TURN_MS = 7000; // nijer theke ek chakkor ghurte koto ms
const RESUME_MS = 2500; // drag sheshe koto pore abar nijer theke ghurbe

const mod = (n: number, m: number) => ((n % m) + m) % m;

export default function PhotoSpin({
  product,
  spin,
  currentRef,
}: {
  product: Product;
  spin: Spin;
  currentRef?: RefObject<string | undefined>; // fly animation er jonno ekhon kon chobi
}) {
  const urls = useMemo(() => spinFrames(spin), [spin]);
  const [frame, setFrame] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [idle, setIdle] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, frame: 0 });
  const ready = loaded >= urls.length;

  useEffect(() => {
    if (currentRef) currentRef.current = urls[frame];
  }, [currentRef, urls, frame]);

  // sob chobi age theke load, jate ghurate gele atke na jay
  useEffect(() => {
    let alive = true;
    const imgs = urls.map((src) => {
      const img = new Image();
      img.onload = img.onerror = () => alive && setLoaded((n) => n + 1);
      img.src = src;
      return img;
    });
    return () => {
      alive = false;
      imgs.forEach((img) => (img.onload = img.onerror = null));
    };
  }, [urls]);

  // nijer theke ghora (sob load hole, user haat na dile)
  useEffect(() => {
    if (!ready || !idle || dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setFrame((f) => mod(f + 1, urls.length)), TURN_MS / urls.length);
    return () => clearInterval(t);
  }, [ready, idle, dragging, urls.length]);

  useEffect(() => {
    if (idle || dragging) return;
    const t = setTimeout(() => setIdle(true), RESUME_MS);
    return () => clearTimeout(t);
  }, [idle, dragging]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, frame };
    setDragging(true);
    setIdle(false);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !box.current) return;
    // chowrar ~80% drag = ek chakkor
    const pxPerFrame = (box.current.clientWidth * 0.8) / urls.length;
    setFrame(mod(drag.current.frame - Math.round((e.clientX - drag.current.x) / pxPerFrame), urls.length));
  };
  const endDrag = () => setDragging(false);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    setIdle(false);
    setFrame((f) => mod(f + step, urls.length));
  };

  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label={`${product.name}: drag or use arrow keys to rotate`}
      aria-valuemin={1}
      aria-valuemax={urls.length}
      aria-valuenow={frame + 1}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      className="absolute inset-0 touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--title)]"
    >
      {/* sob chobi ek jaygay, shudhu current ta dekha jay -> flicker hoy na */}
      {urls.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? `${product.name} photo` : ""}
          draggable={false}
          style={spin.zoom ? { transform: `scale(${spin.zoom})` } : undefined}
          className={`pointer-events-none absolute inset-0 h-full w-full ${
            spin.cover ? "object-cover" : "object-contain p-4 mix-blend-multiply"
          } ${i === frame ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {!ready && (
        <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-1 shadow" aria-live="polite">
          <div
            className="h-1.5 rounded-full bg-[var(--brand)] transition-[width]"
            style={{ width: `${(loaded / urls.length) * 100}%` }}
          />
          <p className="pt-1 text-center text-[11px] text-stone-600">
            Loading photos {loaded}/{urls.length}
          </p>
        </div>
      )}
    </div>
  );
}
