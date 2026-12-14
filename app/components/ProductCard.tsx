"use client";

import {
  useEffect,
  useRef,
  useState,
  type DetailedHTMLProps,
  type HTMLAttributes,
} from "react";

// TypeScript ke <model-viewer> tag chinate hoy
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > &
        Record<string, unknown>;
    }
  }
}

// sob .glb file ei folder e thakbe (public/ er vitore)
const MODEL_DIR = "/assets/product-3d-models";

export type Product = {
  id: number;
  name: string;
  price: number;
  file: string; // jemon "royal_gala_apples.glb"
  minOrder: string;
  location: string;
  date: string;
  tint?: string; // 3D view er pichoner halka abha
};

export default function ProductCard({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const [failed, setFailed] = useState(false);
  const viewer = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = viewer.current;
    const onError = () => setFailed(true);
    el?.addEventListener("error", onError);
    import("@google/model-viewer"); // shudhu browser e load hoy
    return () => el?.removeEventListener("error", onError);
  }, []);

  const tint = product.tint ?? "#7fae4f";
  const total = product.price * qty;
  const change = (step: number) => {
    setQty((q) => Math.max(1, q + step));
    setAdded(false);
  };
  const step =
    "grid h-10 w-10 place-items-center rounded-full text-lg transition text-[var(--title)] hover:bg-[var(--soft)] focus-visible:outline-2 focus-visible:outline-[var(--title)] disabled:opacity-30";

  return (
    <article className="group w-full max-w-sm rounded-[2rem] bg-[image:var(--frame)] p-[2px] text-[var(--text)] shadow-[0_10px_40px_-15px_rgb(0_0_0/0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-15px_rgb(15_116_72/0.45)]">
      <div className="rounded-[1.9rem] bg-[image:var(--card)] p-3">
        <div
          className="relative h-72 cursor-grab overflow-hidden rounded-3xl active:cursor-grabbing"
          style={{
            background: `radial-gradient(circle at 50% 45%, color-mix(in srgb, ${tint} 20%, transparent), transparent 60%), var(--stage)`,
          }}
        >
          <model-viewer
            ref={viewer}
            src={`${MODEL_DIR}/${product.file}`}
            alt={`${product.name} 3D view`}
            camera-controls=""
            auto-rotate=""
            auto-rotate-delay="0"
            rotation-per-second="20deg"
            disable-zoom=""
            disable-pan=""
            touch-action="pan-y"
            interaction-prompt="none"
            shadow-intensity="1"
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "transparent",
            }}
          />
          {failed && (
            <p className="absolute inset-0 grid place-items-center break-all p-6 text-center text-sm text-stone-600">
              Model load hoyni: public{MODEL_DIR}/{product.file}
            </p>
          )}

          <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-[#0f7448] to-[#4f9612] px-3 py-1 text-xs font-semibold text-white">
            Organic
          </span>
          <button
            type="button"
            onClick={() => setLiked(!liked)}
            aria-pressed={liked}
            aria-label="Wishlist"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-xl text-stone-500 backdrop-blur transition hover:scale-110 aria-pressed:text-rose-500"
          >
            {liked ? "♥" : "♡"}
          </button>
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0f7448]/80 px-3 py-1 text-xs text-white transition group-hover:opacity-0">
            ↻ Drag to rotate
          </span>
        </div>

        <div className="space-y-4 px-3 pb-2 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--title)]">
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                From {product.location}, listed {product.date}
              </p>
            </div>
            <p className="text-right">
              <span className="block text-2xl font-bold text-[var(--price)]">
                {product.price} TK
              </span>
              <span className="text-xs text-[var(--muted)]">per KG</span>
            </p>
          </div>

          <div className="flex justify-between rounded-xl bg-[var(--soft)] px-3 py-2 text-xs text-[var(--title)]">
            <span>Min. order: {product.minOrder}</span>
            <span>Sl. no: {String(product.id).padStart(5, "0")}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-[var(--line)] bg-[var(--control)] p-1">
              <button
                type="button"
                className={step}
                onClick={() => change(-1)}
                disabled={qty === 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span
                className="w-12 text-center text-sm font-semibold"
                aria-live="polite"
              >
                {qty} KG
              </span>
              <button
                type="button"
                className={step}
                onClick={() => change(1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAdded(true)}
              className={`h-12 flex-1 rounded-full text-sm font-semibold transition active:scale-95 ${
                added
                  ? "bg-[var(--soft)] text-[var(--title)]"
                  : "bg-[image:var(--btn)] text-[var(--btn-text)] shadow-lg hover:brightness-110"
              }`}
            >
              {added ? "✓ Added to cart" : `Add to cart ${total} TK`}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
