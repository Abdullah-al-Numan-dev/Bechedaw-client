"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const W = 70; // compartment width
const H = 60; // compartment height
const D = 50; // shelf depth

// Isometric projection: x is width, y is depth, z is height
const point = (x: number, y: number, z: number) => `${(x - y) * 0.866},${(x + y) * 0.5 - z}`;
const path = (...points: [number, number, number][]) => `M${points.map((p) => point(...p)).join("L")}Z`;

const cells = [0, 1].flatMap((row) => [0, 1, 2].map((column) => ({ x: column * W, z: row * H })));

const opening = (x: number, z: number) =>
  path([x + 5, D, z + 5], [x + W - 5, D, z + 5], [x + W - 5, D, z + H - 5], [x + 5, D, z + H - 5]);

const tray = (x: number, z: number, out: number) => {
  const [left, right, base, front] = [x + 8, x + W - 8, z + 7, D + out];
  return [
    path([left, D, base], [right, D, base], [right, front, base], [left, front, base]),
    path([right, D, base], [right, front, base], [right, front, base + 12], [right, D, base + 12]),
    path([left, front, base], [right, front, base], [right, front, base + 12], [left, front, base + 12]),
  ];
};

export function EmptyShelf() {
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <figure className="mx-auto w-full max-w-sm text-center">
      <svg viewBox="-85 -135 285 295" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round"
        className="text-forest" aria-hidden onPointerLeave={() => setActive(null)}>
        {/* Top, right side and front of the shelf */}
        <path d={path([0, 0, H * 2], [W * 3, 0, H * 2], [W * 3, D, H * 2], [0, D, H * 2])} />
        <path d={path([W * 3, 0, 0], [W * 3, D, 0], [W * 3, D, H * 2], [W * 3, 0, H * 2])} />
        <path d={path([0, D, 0], [W * 3, D, 0], [W * 3, D, H * 2], [0, D, H * 2])} />

        {cells.map(({ x, z }, index) => (
          <g key={index}>
            <clipPath id={`cell-${index}`}>
              <path d={opening(x, z)} />
            </clipPath>
            {/* Inside edges show that the compartment is empty */}
            <g clipPath={`url(#cell-${index})`} opacity={0.45}>
              <path d={`M${point(x + 5, D, z + 5)}L${point(x + 5, 0, z + 5)}L${point(x + W, 0, z + 5)}`} />
              <path d={`M${point(x + 5, 0, z + 5)}L${point(x + 5, 0, z + H)}`} />
            </g>
            <path d={opening(x, z)} />
          </g>
        ))}

        {cells.map(({ x, z }, index) =>
          tray(x, z, active === index ? 30 : 0).map((d, part) => (
            <motion.path
              key={`${index}-${part}`}
              initial={false}
              animate={{ d }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 22 }}
              style={{ fill: "var(--background)" }}
              strokeWidth={active === index ? 2.5 : 1.5}
            />
          )),
        )}

        {/* Invisible, still hit areas so the trays don't flicker */}
        {cells.map(({ x, z }, index) => (
          <path key={index} d={opening(x, z)} fill="transparent" stroke="none"
            onPointerEnter={() => setActive(index)} onClick={() => setActive(index)} />
        ))}
      </svg>
      <figcaption className="font-mono text-sm text-muted-foreground">
        {active === null ? "rest" : `shelf ${active + 1} · 0 items`}
      </figcaption>
    </figure>
  );
}
