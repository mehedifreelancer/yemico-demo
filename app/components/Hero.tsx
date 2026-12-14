"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { products } from "../data/products";
import { ModelViewer, StarBadge, type ModelViewerElement } from "./ProductBits";
import { useShop } from "./Shop";

// hero te kon kon 3D model ghurbe (file name diye); na pele prothom 4 ta
const HERO_FILES = ["twin_mangoes.glb", "apples.glb", "grapes.glb", "oranges.glb"];
const SLIDE_MS = 7000;

const picked = products.filter((p) => HERO_FILES.includes(p.file));
const slides = picked.length >= 2 ? picked : products.slice(0, 4);

const cssVars = (vars: Record<string, string>) => vars as CSSProperties;

export default function Hero() {
  const { open } = useShop();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const tilt = useRef<HTMLDivElement>(null);
  const viewer = useRef<ModelViewerElement>(null);
  const product = slides[index];
  const tint = product.tint ?? "#80bb01";

  // nijer theke porer slide e jay (mouse upore thakle thame)
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused]);

  // mouse er dike halka 3D tilt (state chara, sorasori style e)
  const onMove = (e: React.PointerEvent) => {
    const el = tilt.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  };
  const resetTilt = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };

  return (
    <section
      id="top"
      aria-label="Featured"
      className="relative mx-auto max-w-6xl scroll-mt-40"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="rounded-[2.5rem] bg-[image:var(--frame)] p-[2px] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
        <div className="relative isolate overflow-hidden rounded-[2.4rem] bg-[image:var(--hero)]">
          {/* background: product er rong er boro glow + bhasha glossy bol */}
          <div
            aria-hidden
            className="absolute -right-24 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full opacity-60 blur-3xl transition-colors duration-700"
            style={{ background: `radial-gradient(circle, ${tint}, transparent 65%)` }}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(color-mix(in_srgb,var(--title)_25%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,black,transparent_70%)]"
          />
          <span aria-hidden className="orb float absolute bottom-8 left-[44%] -z-10 hidden h-10 w-10 lg:block" style={cssVars({ "--orb": tint, "--dur": "7s" })} />
          <span aria-hidden className="orb float absolute bottom-10 left-6 -z-10 h-16 w-16 opacity-80" style={cssVars({ "--dur": "9s", "--delay": "-2s" })} />
          <span aria-hidden className="orb float absolute right-10 top-10 -z-10 h-6 w-6" style={cssVars({ "--orb": "#ffffff", "--dur": "5s" })} />

          <div className="grid items-center gap-4 px-6 py-10 md:px-12 lg:grid-cols-[1fr_1.05fr] lg:py-12">
            {/* ---- left: Yemico er lekha ---- */}
            <div className="relative z-10 text-center lg:text-left">
              <span className="rise-in inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--control)_60%,transparent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--title)] shadow-[inset_0_1px_0_white] backdrop-blur">
                <span aria-hidden>🌿</span> 100% Organic · Farmer &amp; Doctor certified
              </span>

              <h1 className="rise-in mt-5 text-4xl font-black leading-[1.05] tracking-tight text-[var(--title)] [animation-delay:80ms] sm:text-5xl lg:text-[3.6rem]">
                Happy Summer <span className="logo-3d">Organic Food</span> 2025
              </h1>

              <div className="rise-in mt-8 flex flex-wrap justify-center gap-3 [animation-delay:240ms] lg:justify-start">
                <a
                  href="#products"
                  className="gloss inline-flex items-center gap-2 rounded-full bg-[image:var(--btn)] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[var(--btn-text)] transition hover:-translate-y-0.5"
                >
                  Shopping now <span aria-hidden>→</span>
                </a>
                <button
                  type="button"
                  onClick={() => open(product)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--control)_60%,transparent)] px-6 py-3.5 text-sm font-bold text-[var(--title)] shadow-[inset_0_1px_0_white,0_8px_20px_-12px_rgb(0_0_0/0.4)] backdrop-blur transition hover:bg-[var(--control)]"
                >
                  <span aria-hidden>◎</span> View {product.name} in 3D
                </button>
              </div>
            </div>

            {/* ---- right: 3D stage ---- */}
            <div className="[perspective:1200px]" onPointerMove={onMove} onPointerLeave={resetTilt}>
              <div
                ref={tilt}
                className="relative mx-auto h-[22rem] max-w-[34rem] transition-transform duration-300 ease-out [transform-style:preserve-3d] sm:h-[27rem] lg:h-[31rem]"
              >
                <div key={product.id} className="hero-model-in absolute -inset-x-8 inset-y-4">
                  <ModelViewer product={product} viewerRef={viewer} eager />
                </div>

                {/* bhasha kacher badge (3D te samne ese thake) */}
                <div
                  className="float absolute left-0 top-6 rounded-2xl border border-white/60 bg-white/60 p-3 pr-4 shadow-xl backdrop-blur-md sm:-left-4"
                  style={cssVars({ "--z": "70px", "--dur": "6s" })}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Fresh pick</p>
                  <p className="text-xl font-black text-[#0f7448]">{product.name}</p>
                  <p className="text-sm font-bold text-[#4d8500]">
                    {product.price} TK <span className="text-xs font-normal text-stone-500">/ KG</span>
                  </p>
                </div>
                <div
                  className="float absolute right-0 top-[38%] w-20 sm:-right-2"
                  style={cssVars({ "--z": "90px", "--dur": "7s", "--delay": "-3s" })}
                >
                  <StarBadge rating={product.rating} className="w-20 border border-white/60 bg-white/70! shadow-xl backdrop-blur-md" />
                </div>
                <div
                  className="float absolute bottom-24 left-2 flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-xl backdrop-blur-md"
                  style={cssVars({ "--z": "50px", "--dur": "8s", "--delay": "-1s" })}
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#80bb01] text-[10px] text-white">✓</span>
                  {product.certifiedBy === "doctor" ? "Doctor approved" : "Farmer certified"}
                </div>
                <span className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0f7448]/80 px-3 py-1 text-xs text-white">
                  ↻ Drag to rotate
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* hero r nicher kinar e chhoto lafano arrow: niche product card ase bujhay */}
      <a
        href="#products"
        aria-label="Scroll down to products"
        className="group absolute -bottom-7 left-1/2 z-10 h-14 w-14 -translate-x-1/2"
      >
        <span aria-hidden className="absolute inset-1 animate-ping rounded-full bg-[var(--brand)] opacity-40 [animation-duration:2.2s]" />
        <span className="gloss relative grid h-full w-full place-items-center rounded-full border-4 border-[var(--page)] bg-[image:var(--btn)] text-[var(--btn-text)] transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="scroll-cue-arrow h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </a>
    </section>
  );
}
