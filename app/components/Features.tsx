import type { ReactNode } from "react";

// Yemico er service strip (hero r nicher 5 ta suvidha)
const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);

const FEATURES = [
  {
    title: "Free Delivery",
    text: "For all orders over 99 TK",
    icon: icon(
      <>
        <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7" />
        <circle cx="7" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </>,
    ),
  },
  {
    title: "30 Days Return",
    text: "If goods have problems",
    icon: icon(<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />),
  },
  {
    title: "24/7 Support",
    text: "Dedicated support",
    icon: icon(
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
      </>,
    ),
  },
  {
    title: "Safe Payment",
    text: "100% safety system",
    icon: icon(
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>,
    ),
  },
  {
    title: "Member Discount",
    text: "For all orders over 99 TK",
    icon: icon(
      <>
        <path d="M20 12 12 20l-8-8V4h8l8 8Z" />
        <circle cx="8.5" cy="8.5" r="1.3" />
      </>,
    ),
  },
];

export default function Features() {
  return (
    <section aria-label="Why Yemico" className="mx-auto grid max-w-6xl grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-5">
      {FEATURES.map((f) => (
        <div
          key={f.title}
          className="group flex items-center gap-3 rounded-3xl border border-[var(--line)] bg-[image:var(--card)] p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_10px_25px_-18px_rgb(0_0_0/0.5)] transition hover:-translate-y-1"
        >
          <span className="gloss grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[image:var(--btn)] text-[var(--btn-text)] transition group-hover:rotate-[-6deg]">
            {f.icon}
          </span>
          <span className="leading-tight">
            <b className="block text-sm text-[var(--title)]">{f.title}</b>
            <span className="text-xs text-[var(--muted)]">{f.text}</span>
          </span>
        </div>
      ))}
    </section>
  );
}
