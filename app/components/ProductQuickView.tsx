"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "../data/products";
import {
  CertBadge,
  InfoPills,
  ModelViewer,
  QtyStepper,
  StarBadge,
  certifierLabel,
  serial,
  snapshot,
  stageBackground,
  type ModelViewerElement,
} from "./ProductBits";
import { useShop } from "./Shop";

// card/title e click korle ei modal khule: boro 3D view + details + add to cart
export default function ProductQuickView({ product }: { product: Product }) {
  const { close, add } = useShop();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const viewer = useRef<ModelViewerElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Esc = bondho, pichoner page scroll bondho, focus modal e
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      before?.focus();
    };
  }, [close]);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const addToBag = () => {
    add(product, qty, { rect: stage.current!.getBoundingClientRect(), image: snapshot(viewer.current) });
    setAdded(true);
  };

  return (
    <div
      className="overlay-in fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-black/55 px-4 pb-6 pt-24 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-in relative w-full max-w-4xl rounded-[2rem] bg-[image:var(--frame)] p-[3px] text-[var(--text)] shadow-2xl"
      >
        <div className="grid gap-5 rounded-[1.85rem] bg-[image:var(--card)] p-4 md:grid-cols-[1.15fr_1fr] md:p-5">
          <div
            ref={stage}
            className="relative h-80 cursor-grab overflow-hidden rounded-3xl active:cursor-grabbing md:h-[29rem]"
            style={{ background: stageBackground(product.tint) }}
          >
            <ModelViewer product={product} viewerRef={viewer} zoom />
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0f7448]/80 px-3 py-1 text-xs text-white">
              ↻ Drag to rotate · scroll / pinch to zoom
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 pr-12">
              <CertBadge by={product.certifiedBy} className="w-14" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {certifierLabel[product.certifiedBy]}
                </p>
                <h2 id="quick-view-title" className="text-3xl font-bold tracking-tight text-[var(--title)]">
                  {product.name}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <StarBadge rating={product.rating} className="w-16" />
              <div className="flex-1 overflow-hidden rounded-xl bg-[var(--soft)] text-sm text-[var(--title)]">
                <p className="border-b border-[var(--line)] px-3 py-2">Mini order: {product.minOrder}</p>
                <p className="px-3 py-2">Sl.No: {serial(product.id)}</p>
              </div>
            </div>

            <p className="leading-relaxed text-[var(--muted)]">{product.description}</p>

            <InfoPills product={product} />

            <div className="mt-auto space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3">
                <p>
                  <span className="text-3xl font-bold text-[var(--price)]">{product.price} TK</span>
                  <span className="ml-1 text-sm text-[var(--muted)]">/ KG</span>
                </p>
                <QtyStepper qty={qty} onChange={setQty} />
              </div>
              <button
                type="button"
                onClick={addToBag}
                className={`h-12 w-full rounded-full text-sm font-semibold transition active:scale-95 ${
                  added
                    ? "bg-[var(--soft)] text-[var(--title)]"
                    : "bg-[image:var(--btn)] text-[var(--btn-text)] shadow-lg hover:brightness-110"
                }`}
              >
                {added ? "✓ Added to bag" : `Add to cart · ${product.price * qty} TK`}
              </button>
            </div>
          </div>
        </div>

        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[var(--control)] text-2xl text-[var(--muted)] shadow transition hover:rotate-90 hover:text-[var(--title)] md:right-5 md:top-5"
        >
          ×
        </button>
      </div>
    </div>
  );
}
