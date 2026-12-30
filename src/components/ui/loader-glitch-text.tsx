"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const glitchChars = "!@#$%^&*<>{}[]|/~";
const profiles = {
  subtle: { interval: 360, duration: "4s", count: 1 },
  medium: { interval: 180, duration: "2s", count: 2 },
  heavy: { interval: 120, duration: "1s", count: 3 },
};

export type LoaderGlitchTextProps = {
  text?: string;
  intensity?: keyof typeof profiles;
  className?: string;
};

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)");
}

function subscribeToMotion(callback: () => void) {
  const preference = reducedMotion();
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

export function LoaderGlitchText({ text = "Loading", intensity = "medium", className }: LoaderGlitchTextProps) {
  const [scrambled, setScrambled] = useState<{ original: string; display: string } | null>(null);
  const reduced = useSyncExternalStore(subscribeToMotion, () => reducedMotion().matches, () => true);
  const profile = profiles[intensity];

  useEffect(() => {
    if (reduced || !text.trim()) return;
    let restore: number | undefined;
    const interval = window.setInterval(() => {
      const characters = Array.from(text);
      const choices = characters.map((character, index) => character === " " ? -1 : index).filter((index) => index >= 0);
      for (let i = 0; i < profile.count && choices.length; i++) {
        const [index] = choices.splice(Math.floor(Math.random() * choices.length), 1);
        characters[index] = glitchChars[Math.floor(Math.random() * glitchChars.length)];
      }
      setScrambled({ original: text, display: characters.join("") });
      restore = window.setTimeout(() => setScrambled(null), 65);
    }, profile.interval);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(restore);
    };
  }, [profile, reduced, text]);

  const display = !reduced && scrambled?.original === text ? scrambled.display : text;

  return (
    <output className={["glitch-loader", className].filter(Boolean).join(" ")}
      data-slot="loader-glitch-text" style={{ animationDuration: profile.duration }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
      <span className="glitch-layer glitch-layer-a" aria-hidden="true">{display}</span>
      <span className="glitch-layer glitch-layer-b" aria-hidden="true">{display}</span>
    </output>
  );
}

export default LoaderGlitchText;
