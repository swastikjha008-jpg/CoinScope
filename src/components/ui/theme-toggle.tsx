"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const noop = () => () => {};

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const dark = !ready || resolvedTheme !== "light";

  return (
    <div className={["appearance-toggle", className].filter(Boolean).join(" ")}>
      <button type="button" className="appearance-switch" role="switch" aria-label="Dark appearance"
        aria-checked={dark} title={dark ? "Switch to light appearance" : "Switch to dark appearance"}
        disabled={!ready} onClick={() => setTheme(dark ? "light" : "dark")}>
        <span className="appearance-thumb" aria-hidden="true"/>
        <Moon size={15} strokeWidth={1.5} aria-hidden="true"/>
        <Sun size={15} strokeWidth={1.5} aria-hidden="true"/>
      </button>
      <button type="button" className="appearance-system" aria-label="Use system appearance"
        aria-pressed={ready && theme === "system"} title="Use system appearance"
        disabled={!ready} onClick={() => setTheme("system")}>
        <Monitor size={15} strokeWidth={1.5} aria-hidden="true"/>
      </button>
    </div>
  );
}
