import { useId } from "react";
import { cn } from "@/lib/utils";
import { CountUp } from "./CountUp";

const at = (angle: number, radius: number) => {
  const rad = (angle * Math.PI) / 180;
  return `${(100 + radius * Math.cos(rad)).toFixed(2)} ${(100 + radius * Math.sin(rad)).toFixed(2)}`;
};

/*
 * One side of the wreath, climbing from the bottom (102°) toward the top: a pair of leaves at
 * each step, one splaying out and one in, getting smaller toward the tip.
 */
const LEAVES = Array.from({ length: 10 }, (_, i) => {
  const angle = 108 + i * 14.2;
  const size = 1.12 - i * 0.052;
  return [
    { at: at(angle, 80), turn: angle + 90 - 36, size, step: i },
    { at: at(angle + 6, 80), turn: angle + 96 + 32, size: size * 0.86, step: i },
  ];
}).flat().concat({ at: at(245, 80), turn: 245 + 92, size: 0.72, step: 10 });

const BERRIES = [130, 172, 214].map((angle, i) => ({ at: at(angle, i % 2 ? 72 : 89), step: i * 3 + 2 }));

type Props = {
  years: number;
  /** `dark` for use on the espresso bands. */
  tone?: "light" | "dark";
  /** Writes "Years" under the number, for places with no heading beside the emblem. */
  caption?: boolean;
  /** Count up from zero when scrolled into view. */
  count?: boolean;
  className?: string;
};

/** The years of legacy inside a golden laurel wreath. Set its width; everything scales with it. */
export function LegacyEmblem({ years, tone = "light", caption = false, count = true, className }: Props) {
  const id = useId();
  const delay = (step: number) => ({ animationDelay: `${250 + step * 90}ms` });
  return (
    <span className={cn("@container relative inline-grid aspect-square shrink-0 place-items-center", className)}>
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`${id}lit`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: "var(--color-gold-600)" }} />
            <stop offset="0.55" style={{ stopColor: "var(--color-gold-400)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-gold-200)" }} />
          </linearGradient>
          <linearGradient id={`${id}shade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--color-gold-600) 60%, black)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-gold-500)" }} />
          </linearGradient>
        </defs>
        {[undefined, "matrix(-1 0 0 1 200 0)"].map((mirror, side) => (
          <g key={side} transform={mirror}>
            <path d={`M${at(94, 80)} A80 80 0 0 1 ${at(245, 80)}`} fill="none" strokeWidth="2.2" strokeLinecap="round" style={{ stroke: "var(--color-gold-600)" }} />
            {LEAVES.map((l, i) => (
              <g key={i} transform={`translate(${l.at}) rotate(${l.turn}) scale(${l.size})`}>
                <g className="fx-leaf" style={delay(l.step)}>
                  {/* stalk, then the two halves of the blade and its midrib */}
                  <path d="M0 0 L5 0" strokeWidth="1.4" style={{ stroke: "var(--color-gold-600)" }} />
                  <path d="M4 0 C9 -7.5 19 -9.5 31 -2.5 C22 -1.8 13 -0.8 4 0Z" fill={`url(#${id}lit)`} />
                  <path d="M4 0 C13 -0.8 22 -1.8 31 -2.5 C22 5.5 11 6.5 4 0Z" fill={`url(#${id}shade)`} />
                  <path d="M5 -0.1 Q17 -1.8 28 -2.4" fill="none" strokeWidth="0.55" style={{ stroke: "var(--color-gold-100)" }} />
                </g>
              </g>
            ))}
            {BERRIES.map((b) => (
              <g key={b.at} transform={`translate(${b.at})`}>
                <g className="fx-leaf" style={delay(b.step)}>
                  <circle r="3.4" fill={`url(#${id}shade)`} />
                  <circle cx="-1" cy="-1" r="1.2" style={{ fill: "var(--color-gold-100)" }} />
                </g>
              </g>
            ))}
          </g>
        ))}
      </svg>
      <span className="relative flex flex-col items-center font-display leading-none">
        <span className={cn("fx-gold-number text-[37cqw] font-bold", tone === "dark" && "fx-gold-number-dark")}>
          {count ? <CountUp value={years} duration={2200} /> : years}
        </span>
        {caption ? (
          <span className={cn("mt-[1cqw] font-sans text-[10cqw] font-semibold tracking-[0.2em] uppercase", tone === "dark" ? "text-gold-200" : "text-brand-700")}>
            Years
          </span>
        ) : null}
      </span>
    </span>
  );
}
