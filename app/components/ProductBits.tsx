"use client";

// Card ar modal duijon-i ei chhoto tukro gulo use kore

import {
  useEffect,
  useState,
  type DetailedHTMLProps,
  type HTMLAttributes,
  type RefObject,
} from "react";
import { MODEL_DIR, type Certifier, type Product } from "../data/products";

// TypeScript ke <model-viewer> tag chinate hoy
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- JSX augmentation e namespace lagbei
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

export type ModelViewerElement = HTMLElement & {
  loaded?: boolean;
  toDataURL?: (type?: string) => string;
};

// fly animation er jonno 3D view er current frame er chhobi
export function snapshot(el: ModelViewerElement | null) {
  try {
    return el?.loaded ? el.toDataURL?.("image/png") : undefined;
  } catch {
    return undefined;
  }
}

export function ModelViewer({
  product,
  viewerRef,
  zoom = false,
  eager = false,
}: {
  product: Product;
  viewerRef: RefObject<ModelViewerElement | null>;
  zoom?: boolean;
  eager?: boolean; // hero r moto upore thakle sathe sathe load
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = viewerRef.current;
    const onError = () => setFailed(true);
    el?.addEventListener("error", onError);
    import("@google/model-viewer"); // shudhu browser e load hoy
    return () => el?.removeEventListener("error", onError);
  }, [viewerRef]);

  return (
    <>
      <model-viewer
        ref={viewerRef}
        src={`${MODEL_DIR}/${product.file}`}
        alt={`${product.name} 3D view`}
        camera-controls=""
        auto-rotate=""
        auto-rotate-delay="0"
        rotation-per-second="5deg"
        disable-pan=""
        {...(zoom ? {} : { "disable-zoom": "" })}
        touch-action="pan-y"
        interaction-prompt="none"
        shadow-intensity="1"
        loading={eager ? "eager" : "lazy"}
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
    </>
  );
}

export const stageBackground = (tint = "#7fae4f") =>
  `radial-gradient(circle at 50% 45%, color-mix(in srgb, ${tint} 20%, transparent), transparent 60%), var(--stage)`;

// ---------- avatar: farmer / doctor (line art) ----------

function FarmerIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* straw hat */}
      <path d="M8 19.5c3.5 2 9.5 3 16 3s12.5-1 16-3" />
      <path d="M14.5 20c.5-5.5 4.3-9 9.5-9s9 3.5 9.5 9" />
      <path d="M15 17.5c5.5 1.4 12.5 1.4 18 0" />
      {/* face */}
      <path d="M17 22.5c.3 5.6 3.2 9 7 9s6.7-3.4 7-9" />
      <path d="M21.2 25.6h.01M26.8 25.6h.01" strokeWidth="2.4" />
      <path d="M22 28.4c1.2.9 2.8.9 4 0" />
      {/* shoulders + overall straps */}
      <path d="M9 45c.8-7.2 6.4-11.5 15-11.5S38.2 37.8 39 45" />
      <path d="M18 35v10M30 35v10M18 40h12" />
      {/* wheat */}
      <path d="M41 44V30" />
      <path d="M41 33c-2-.6-3-2.2-3-4 2 .6 3 2.2 3 4Zm0 0c2-.6 3-2.2 3-4-2 .6-3 2.2-3 4Zm0 4c-2-.6-3-2.2-3-4 2 .6 3 2.2 3 4Zm0 0c2-.6 3-2.2 3-4-2 .6-3 2.2-3 4Z" />
    </svg>
  );
}

function DoctorIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* head + hair */}
      <path d="M15.5 20c0-6 3.8-10 8.5-10s8.5 4 8.5 10" />
      <path d="M15.5 20c.3 6.8 3.8 11 8.5 11s8.2-4.2 8.5-11" />
      {/* head mirror band */}
      <path d="M15.7 16.5c5.4-2 11.2-2 16.6 0" />
      <circle cx="24" cy="13.6" r="3" />
      <path d="M21.2 22.8h.01M26.8 22.8h.01" strokeWidth="2.4" />
      <path d="M22.2 26.2c1.1.7 2.5.7 3.6 0" />
      {/* coat + collar */}
      <path d="M8 46c.8-7.8 6.6-12.5 16-12.5S39.2 38.2 40 46" />
      <path d="M19 33.8 24 40l5-6.2M24 40v6" />
      {/* stethoscope */}
      <path d="M17 34.5c-1.5 3-1.6 6 0 8.2 1.5 2 4.5 2 5.2-.4" />
      <circle cx="31.5" cy="40.5" r="2" />
      <path d="M29.8 34.3c1.4 1.5 1.9 3.4 1.7 4.2" />
    </svg>
  );
}

export const certifierLabel: Record<Certifier, string> = {
  farmer: "Farmer certified",
  doctor: "Doctor approved",
};

export function CertBadge({
  by,
  className = "",
}: {
  by: Certifier;
  className?: string;
}) {
  return (
    <span
      title={certifierLabel[by]}
      aria-label={certifierLabel[by]}
      role="img"
      className={`grid aspect-square place-items-center rounded-xl bg-[var(--control)] p-1 text-[var(--title)] shadow-sm ${className}`}
    >
      {by === "farmer" ? <FarmerIcon /> : <DoctorIcon />}
    </span>
  );
}

// ---------- stars (majher ta boro, arch er moto) ----------

function Star({ size, lift }: { size: number; lift: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ transform: `translateY(${-lift}px)` }}
      aria-hidden
    >
      <path
        d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.6Z"
        fill="#f5b301"
        stroke="#d98e04"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarBadge({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) {
  const n = Math.max(1, Math.min(5, Math.round(rating)));
  const mid = (n - 1) / 2;
  return (
    <span
      role="img"
      aria-label={`Rated ${n} out of 5`}
      title={`${n} / 5`}
      className={`flex aspect-square items-end justify-center rounded-xl bg-[var(--control)] pb-3 shadow-sm ${className}`}
    >
      {Array.from({ length: n }, (_, i) => {
        const d = Math.abs(i - mid);
        const size = n >= 5 ? 15 - d * 2 : 18 - d * 4;
        return <Star key={i} size={size} lift={(mid - d) * 3} />;
      })}
    </span>
  );
}

// ---------- nicher info pill gulo ----------

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden>
      <circle
        cx="12"
        cy="13"
        r="8.5"
        fill="#fff"
        stroke="#b91c1c"
        strokeWidth="2"
      />
      <path
        d="M12 8.5V13l3 2"
        stroke="#1c1917"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M5 5.5 7.5 3M19 5.5 16.5 3"
        stroke="#b91c1c"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden>
      <path
        d="M4 20.5 8 15h8l4 5.5H4Z"
        fill="#4ade80"
        stroke="#15803d"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M12 2.5a5.5 5.5 0 0 0-5.5 5.5c0 4 5.5 9.5 5.5 9.5s5.5-5.5 5.5-9.5A5.5 5.5 0 0 0 12 2.5Z"
        fill="#ef4444"
        stroke="#b91c1c"
        strokeWidth="1"
      />
      <circle cx="12" cy="8" r="2" fill="#fff" />
    </svg>
  );
}

function RosetteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden>
      <path
        d="m8 14-2.5 8 3.5-1.6L11 23l1-8M16 14l2.5 8-3.5-1.6L13 23l-1-8"
        fill="#8b5cf6"
        stroke="#6d28d9"
        strokeWidth=".8"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="9.5"
        r="7"
        fill="#fbbf24"
        stroke="#d97706"
        strokeWidth="1"
      />
      <circle
        cx="12"
        cy="9.5"
        r="4"
        fill="#fde68a"
        stroke="#d97706"
        strokeWidth=".8"
      />
    </svg>
  );
}

const pill =
  "flex min-w-0 items-center justify-center gap-1.5 rounded-xl bg-[var(--control)] px-2 py-1.5 text-xs text-[var(--text)] shadow-sm";

export function InfoPills({ product }: { product: Product }) {
  const [date, time] = product.listedAt.split(" ");
  return (
    <div className="grid grid-cols-3 gap-2">
      <span className={`${pill} justify-start`}>
        <ClockIcon />
        <span className="whitespace-nowrap text-[11px] leading-tight tabular-nums">
          <time dateTime={product.listedAt.replace(" ", "T")}>
            {date}
            <br />
            {time}
          </time>
        </span>
      </span>
      <span className={pill}>
        <PinIcon />
        <span className="truncate">{product.location}</span>
      </span>
      <span className={pill}>
        <RosetteIcon />
        <span className="truncate">
          {product.organic ? "organic" : "regular"}
        </span>
      </span>
    </div>
  );
}

// ---------- quantity +/- ----------

const step =
  "grid h-10 w-10 place-items-center rounded-full text-lg transition text-[var(--title)] hover:bg-[var(--soft)] focus-visible:outline-2 focus-visible:outline-[var(--title)] disabled:opacity-30";

export function QtyStepper({
  qty,
  onChange,
  unit = "KG",
}: {
  qty: number;
  onChange: (q: number) => void;
  unit?: string;
}) {
  return (
    <div className="flex items-center rounded-full border border-[var(--line)] bg-[var(--control)] p-1">
      <button
        type="button"
        className={step}
        onClick={() => onChange(Math.max(1, qty - 1))}
        disabled={qty === 1}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span
        className="w-12 text-center text-sm font-semibold"
        aria-live="polite"
      >
        {qty} {unit}
      </span>
      <button
        type="button"
        className={step}
        onClick={() => onChange(qty + 1)}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export const serial = (id: number) => String(id).padStart(5, "0");

// ---------- like (heart) button: like dile FB/Twitter er moto spark burst ----------

const SPARK_COLORS = ["#f43f5e", "#f59e0b", "#38bdf8", "#84cc16", "#ec4899", "#a855f7", "#f97316", "#22c55e"];

export function LikeButton({
  liked,
  onToggle,
  className = "relative", // position (absolute/relative) bahire theke dao
}: {
  liked: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const [burst, setBurst] = useState(0);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (!liked) setBurst((b) => b + 1); // shudhu like korle burst, unlike e na
        onToggle();
      }}
      aria-pressed={liked}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/80 text-stone-500 backdrop-blur transition hover:scale-110 aria-pressed:text-rose-500 ${className}`}
    >
      {burst > 0 && (
        <span key={burst} aria-hidden className="like-burst pointer-events-none absolute inset-0">
          <span className="like-ring" />
          {SPARK_COLORS.map((c, i) => (
            <span key={i}>
              <span className="like-spark" style={{ ["--a" as string]: `${i * 45}deg`, ["--c" as string]: c, ["--d" as string]: "-30px" }} />
              <span className="like-spark like-spark-sm" style={{ ["--a" as string]: `${i * 45 + 16}deg`, ["--c" as string]: SPARK_COLORS[(i + 3) % 8], ["--d" as string]: "-22px" }} />
            </span>
          ))}
        </span>
      )}
      <svg key={liked ? `on-${burst}` : "off"} viewBox="0 0 24 24" className={`h-5 w-5 ${liked ? "like-pop" : ""}`} aria-hidden>
        <path
          d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 2.9c0 6.1-8 11-8 11Z"
          fill={liked ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

// dam lekha: 4200000 -> "42,00,000" (Bangladesh er moto lakh/crore comma)
export const tk = (n: number) => n.toLocaleString("en-IN");
