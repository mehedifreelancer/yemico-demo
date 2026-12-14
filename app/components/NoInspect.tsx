"use client";

import { useEffect } from "react";

// Right-click menu ar DevTools er shortcut bondho kore.
// Note: eta shudhu sadharon user ke atkay; browser menu diye DevTools tobuo khola jay.
export default function NoInspect() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => e.preventDefault();

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const blocked =
        e.key === "F12" ||
        // Ctrl+Shift+I/J/C (Windows/Linux), Cmd+Option+I/J/C (Mac)
        (mod && (e.shiftKey || e.altKey) && ["i", "j", "c"].includes(key)) ||
        // view-source: Ctrl+U / Cmd+Option+U
        (mod && key === "u");
      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("contextmenu", onContextMenu, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, []);

  return null;
}
