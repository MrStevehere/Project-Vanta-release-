import { useMemo } from "react";
import { useConfig } from "@/lib/game";

type Flake = {
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
};

type Light = {
  left: string;
  top: string;
  color: string;
  delay: string;
};

/** Soft snow + twinkling “tree lights” — only for Vanta Christmas. */
export function SnowOverlay() {
  const { data: config } = useConfig();
  const active = config?.uiTheme === "christmas";

  const flakes = useMemo<Flake[]>(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        left: `${(i * 17 + 7) % 100}%`,
        size: 2 + (i % 4),
        delay: `${(i % 12) * 0.35}s`,
        duration: `${8 + (i % 7)}s`,
        opacity: 0.35 + (i % 5) * 0.1,
      })),
    [],
  );

  const lights = useMemo<Light[]>(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: `${6 + ((i * 31) % 88)}%`,
        top: `${8 + ((i * 19) % 70)}%`,
        color: ["#ff3b4a", "#2ee56a", "#ffd34e", "#5ec8ff"][i % 4] ?? "#ff3b4a",
        delay: `${(i % 6) * 0.4}s`,
      })),
    [],
  );

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <style>{`
        @keyframes vanta-snow {
          0%   { transform: translate3d(0, -10vh, 0); }
          100% { transform: translate3d(12px, 110vh, 0); }
        }
        @keyframes vanta-twinkle {
          0%, 100% { opacity: 0.45; transform: scale(0.9); }
          50%      { opacity: 1;    transform: scale(1.35); }
        }
      `}</style>

      {flakes.map((f, i) => (
        <span
          key={`s-${i}`}
          style={{
            position: "absolute",
            left: f.left,
            top: "-8px",
            width: f.size,
            height: f.size,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            opacity: f.opacity,
            animation: `vanta-snow ${f.duration} linear ${f.delay} infinite`,
          }}
        />
      ))}

      {lights.map((l, i) => (
        <span
          key={`l-${i}`}
          style={{
            position: "absolute",
            left: l.left,
            top: l.top,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: l.color,
            boxShadow: `0 0 14px 5px ${l.color}`,
            animation: `vanta-twinkle 1.8s ease-in-out ${l.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}