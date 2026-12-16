"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "../data/products";
import {
  CertBadge,
  InfoPills,
  LikeButton,
  ModelViewer,
  QtyStepper,
  StarBadge,
  serial,
  tk,
  snapshot,
  stageBackground,
  type ModelViewerElement,
} from "./ProductBits";
import PhotoSpin from "./PhotoSpin";
import { useShop } from "./Shop";

export type { Product };

// sharp = true hole card er sob kona dharalo (border-radius nai), baki shob same
export default function ProductCard({
  product,
  sharp = false,
}: {
  product: Product;
  sharp?: boolean;
}) {
  const { open, add, liked: likedIds, toggleLike } = useShop();
  const [qty, setQty] = useState(1);
  const liked = likedIds.includes(product.id);
  const [added, setAdded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const viewer = useRef<ModelViewerElement>(null);
  const photo = useRef<string | undefined>(undefined); // spin hole ekhon kon chobi
  const unit = product.unit ?? "KG";
  const pressAt = useRef({ x: 0, y: 0 });

  // "Added" lekha ektu pore abar normal button hoye jay
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const addToBag = () => {
    const rect = stage.current!.getBoundingClientRect();
    add(product, qty, {
      rect,
      image: product.spin ? photo.current : snapshot(viewer.current),
    });
    setAdded(true);
  };

  // drag kore ghurale modal khulbe na, shudhu click/tap e khulbe
  const onStageClick = (e: React.MouseEvent) => {
    const moved = Math.hypot(
      e.clientX - pressAt.current.x,
      e.clientY - pressAt.current.y,
    );
    if (moved < 6) open(product, { sharp });
  };

  return (
    <article
      className={`group w-full max-w-sm ${sharp ? "sharp-corners" : ""} rounded-[2rem] bg-[image:var(--frame)] p-[2px] text-[var(--text)] shadow-[0_10px_40px_-15px_rgb(0_0_0/0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-15px_rgb(15_116_72/0.45)]`}
    >
      <div className="space-y-3 rounded-[1.9rem] bg-[image:var(--card)] p-3">
        <header className="grid grid-cols-[3.75rem_1fr_3.75rem] items-stretch gap-2">
          <CertBadge by={product.certifiedBy} />
          <button
            type="button"
            onClick={() => open(product, { sharp })}
            className="flex flex-col overflow-hidden rounded-xl bg-[var(--control)] text-center shadow-sm transition hover:ring-2 hover:ring-[var(--line)] focus-visible:outline-2 focus-visible:outline-[var(--title)]"
          >
            <span className="flex flex-1 items-center justify-center px-2 py-1.5 text-lg font-bold leading-tight text-[var(--title)]">
              {product.name}
            </span>
            <span className="grid grid-cols-2 divide-x divide-[var(--line)] border-t border-[var(--line)] text-[11px] text-[var(--muted)]">
              <span className="truncate px-1 py-1">
                Mini order: {product.minOrder}
              </span>
              <span className="truncate px-1 py-1">
                Sl.No: {serial(product.id)}
              </span>
            </span>
          </button>
          <StarBadge rating={product.rating} />
        </header>

        <div
          ref={stage}
          onPointerDownCapture={(e) =>
            (pressAt.current = { x: e.clientX, y: e.clientY })
          }
          onClick={onStageClick}
          className="relative h-64 cursor-grab overflow-hidden rounded-3xl active:cursor-grabbing"
          style={{ background: stageBackground(product.tint) }}
        >
          {product.spin ? (
            <PhotoSpin
              product={product}
              spin={product.spin}
              currentRef={photo}
            />
          ) : (
            <ModelViewer product={product} viewerRef={viewer} />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              open(product, { sharp });
            }}
            aria-label={`Open ${product.name} in 3D view`}
            className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-stone-600 backdrop-blur transition hover:scale-110"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
            </svg>
          </button>
          <LikeButton
            liked={liked}
            onToggle={() => toggleLike(product.id)}
            className="absolute right-3 top-3"
          />
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0f7448]/80 px-3 py-1 text-xs text-white transition group-hover:opacity-0">
            ↻ Drag to rotate · tap to open
          </span>
        </div>

        <InfoPills product={product} />

        <div className="flex items-center justify-between gap-3 px-1 pt-1">
          <p className="whitespace-nowrap">
            <span className="text-2xl font-bold text-[var(--price)]">
              {tk(product.price)} TK
            </span>
            <span className="ml-1 text-xs text-[var(--muted)]">/ {unit}</span>
          </p>
          <QtyStepper qty={qty} onChange={setQty} unit={unit} />
        </div>

        <button
          type="button"
          onClick={addToBag}
          className={`h-12 w-full rounded-full text-sm font-semibold transition active:scale-95 ${
            added
              ? "bg-[var(--soft)] text-[var(--title)]"
              : "gloss bg-[image:var(--btn)] text-[var(--btn-text)] hover:brightness-110"
          }`}
        >
          {added
            ? "✓ Added to bag"
            : `Add to cart · ${tk(product.price * qty)} TK`}
        </button>
      </div>
    </article>
  );
}
