"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/8bit/button";

function isEditableTarget(t: EventTarget | null): boolean {
  if (!t || !(t instanceof HTMLElement)) return false;
  const tag = t.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return t.isContentEditable;
}

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Standard next-themes hydration pattern — render only after mount to
    // avoid SSR/CSR mismatch on the icon. Safe one-shot setState.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key !== "d" && e.key !== "D") return;
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resolvedTheme, setTheme]);

  if (!mounted) {
    // Avoid hydration mismatch — server renders no icon since it doesn't
    // know the theme yet. Reserve the same width with a placeholder.
    return <div className="size-8" aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";
  return (
    <Button
      size="icon"
      variant="outline"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title="Toggle theme (D)"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
