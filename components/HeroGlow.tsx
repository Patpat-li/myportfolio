"use client";

import type { PointerEvent, ReactNode } from "react";

export default function HeroGlow({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className: string;
  labelledBy: string;
}) {
  function moveGlow(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <section
      aria-labelledby={labelledBy}
      className={`hero-glow ${className}`}
      onPointerMove={moveGlow}
    >
      {children}
    </section>
  );
}
