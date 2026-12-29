"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import { degree } from "@/data/profile";

const years = Array.from({ length: degree.to - degree.from + 1 }, (_, index) => degree.from + index);

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--tilt-x", String((event.clientX - box.left) / box.width - 0.5));
  card.style.setProperty("--tilt-y", String((event.clientY - box.top) / box.height - 0.5));
}

function settle(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}

/** `progress` runs from 0, the first day of the degree, to 1, graduation. */
export function StudentPass({ progress }: { progress: number }) {
  return (
    <div className="pass-holder" onPointerMove={tilt} onPointerLeave={settle}>
      <div className="pass">
        <div className="flex items-start justify-between gap-4">
          <p className="text-2xl font-extrabold leading-tight tracking-tight">Nathan Wong</p>
          <span className="rounded-md bg-white px-2.5 py-1.5">
            <Image src="/nus-logo.png" alt="NUS" width={299} height={168} className="h-auto w-16" />
          </span>
        </div>
        <p className="mt-auto leading-snug">
          <span className="block font-bold">{degree.title}</span>
          {degree.school}
        </p>
        <div
          role="img"
          aria-label={`${degree.from} to ${degree.to}, ${Math.round(progress * 100)}% of the way through`}
          className="pass-line"
        >
          <span className="pass-done" style={{ scale: `${progress} 1` }} />
          {years.map((year, index) => {
            const at = index / (years.length - 1);
            return (
              <span key={year} className={`pass-year ${at <= progress ? "is-passed" : ""}`} style={{ left: `${at * 100}%` }}>
                <span>{year}</span>
              </span>
            );
          })}
          <span className="pass-train" style={{ left: `${progress * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
