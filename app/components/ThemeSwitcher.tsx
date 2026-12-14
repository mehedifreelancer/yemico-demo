"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

// notun theme lagle ekhane ar ekta block jog korun
const themes = {
  green: {
    label: "Green theme",
    dot: "linear-gradient(135deg, #81bb00, #0f7448)",
    vars: {
      "--page": "#f5f5f4",
      "--frame": "linear-gradient(135deg, #a6d42a, #e4f3bc, #0f7448)",
      "--card": "linear-gradient(180deg, #fff, #f4fae6)",
      "--stage": "linear-gradient(150deg, #fbfef3, #e3f2bd 60%, #c4e27c)",
      "--text": "#1c1917",
      "--muted": "#78716c",
      "--title": "#0f7448",
      "--price": "#4d8500",
      "--soft": "#eef7d8",
      "--control": "#fff",
      "--line": "#cfe59a",
      "--btn": "linear-gradient(90deg, #0f7448, #5c9e0a)",
      "--btn-text": "#fff",
      // header / hero
      "--brand": "#80bb01",
      "--brand-text": "#fff",
      "--nav": "linear-gradient(180deg, #17a064, #0e7346 55%, #0a5c37)",
      "--nav-text": "#fff",
      "--glass": "rgb(255 255 255 / 0.78)",
      "--hero": "radial-gradient(120% 130% at 85% 15%, #fbfff0 0%, #e4f4c2 38%, #a9d64e 100%)",
    },
  },
  dark: {
    label: "Blackish theme",
    dot: "linear-gradient(135deg, #404040, #0a0a0a)",
    vars: {
      "--page": "#0a0a0a",
      "--frame": "linear-gradient(135deg, #525252, #262626, #fbbf24)",
      "--card": "linear-gradient(180deg, #1f1f1f, #171717)",
      "--stage": "linear-gradient(150deg, #404040, #262626 60%, #171717)",
      "--text": "#fafafa",
      "--muted": "#a3a3a3",
      "--title": "#fff",
      "--price": "#fbbf24",
      "--soft": "#262626",
      "--control": "#262626",
      "--line": "#404040",
      "--btn": "linear-gradient(90deg, #fbbf24, #fcd34d)",
      "--btn-text": "#171717",
      "--brand": "#fbbf24",
      "--brand-text": "#171717",
      "--nav": "linear-gradient(180deg, #2e2e2e, #161616 55%, #0b0b0b)",
      "--nav-text": "#fafafa",
      "--glass": "rgb(18 18 18 / 0.78)",
      "--hero": "radial-gradient(120% 130% at 85% 15%, #3b3b3b 0%, #1d1d1d 45%, #0b0b0b 100%)",
    },
  },
  white: {
    label: "White theme",
    dot: "#ffffff",
    vars: {
      "--page": "#ffffff",
      "--frame": "linear-gradient(135deg, #e7e5e4, #f5f5f4, #d6d3d1)",
      "--card": "linear-gradient(180deg, #fff, #fff)",
      "--stage": "linear-gradient(150deg, #fff, #fafaf9 60%, #f0efed)",
      "--text": "#1c1917",
      "--muted": "#78716c",
      "--title": "#1c1917",
      "--price": "#0f7448",
      "--soft": "#f5f5f4",
      "--control": "#fff",
      "--line": "#e7e5e4",
      "--btn": "linear-gradient(90deg, #1c1917, #44403c)",
      "--btn-text": "#fff",
      "--brand": "#0f7448",
      "--brand-text": "#fff",
      "--nav": "linear-gradient(180deg, #ffffff, #f4f4f3 55%, #e9e8e6)",
      "--nav-text": "#1c1917",
      "--glass": "rgb(255 255 255 / 0.82)",
      "--hero": "radial-gradient(120% 130% at 85% 15%, #ffffff 0%, #f6f6f5 45%, #e4e2df 100%)",
    },
  },
};

type ThemeName = keyof typeof themes;

const ThemeContext = createContext<{ theme: ThemeName; pick: (name: ThemeName) => void } | null>(null);

// rong bachhai er gol button gulo; desktop e bame bhese thake, mobile e menu drawer e
export function ThemeSwatches({ row = false }: { row?: boolean }) {
  const ctx = useContext(ThemeContext);
  if (!ctx) return null;
  return (
    <>
      {(Object.keys(themes) as ThemeName[]).map((name) => (
        <button
          key={name}
          type="button"
          onClick={() => ctx.pick(name)}
          aria-label={themes[name].label}
          aria-pressed={ctx.theme === name}
          title={themes[name].label}
          style={{ background: themes[name].dot }}
          className={`rounded-full border border-stone-300 ring-offset-2 transition hover:scale-110 aria-pressed:ring-2 aria-pressed:ring-stone-900 ${
            row ? "h-8 w-8" : "h-6 w-6"
          }`}
        />
      ))}
    </>
  );
}

export default function ThemeSwitcher({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>("green");

  // ager bachai kora theme mone rakhe
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved && saved in themes) setTheme(saved as ThemeName);
  }, []);

  const pick = (name: ThemeName) => {
    setTheme(name);
    localStorage.setItem("theme", name);
  };

  return (
    <ThemeContext.Provider value={{ theme, pick }}>
      <div
        style={themes[theme].vars as CSSProperties}
        className="min-h-screen bg-[var(--page)] transition-colors"
      >
        {/* desktop/tablet: bame bhasha swatcher (swatch-ripple: border theke dheu uthe).
            mobile e eta lukano; menu drawer e ThemeSwatches dekhay */}
        <div className="swatch-ripple fixed left-2 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 rounded-full border-2 border-[var(--line)] bg-white p-2 shadow-lg md:flex">
          <ThemeSwatches />
        </div>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
