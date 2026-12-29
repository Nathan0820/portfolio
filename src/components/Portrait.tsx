"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

function look(event: PointerEvent<HTMLDivElement>) {
  const frame = event.currentTarget;
  const box = frame.getBoundingClientRect();
  frame.style.setProperty("--look-x", `${event.clientX - box.left}px`);
  frame.style.setProperty("--look-y", `${event.clientY - box.top}px`);
}

function lookAway(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--look-x");
  event.currentTarget.style.removeProperty("--look-y");
}

/** The photo loads out of ASCII characters as you scroll. Under the pointer, the characters come back. */
export function Portrait() {
  const layer = { fill: true, sizes: "(min-width: 48rem) 45vw, 90vw" };
  return (
    <div className="portrait" onPointerDown={look} onPointerMove={look} onPointerLeave={lookAway}>
      <Image
        {...layer}
        src="/profile.jpg"
        alt="Nathan Wong in a white jacket, smiling in front of a stone building"
        className="object-cover object-top"
      />
      <Image {...layer} src="/profile-ascii.webp" alt="" className="portrait-ascii object-cover object-top" />
    </div>
  );
}
