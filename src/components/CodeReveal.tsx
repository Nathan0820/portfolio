"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import type { Picture } from "@/data/projects";
import { DemoImage } from "./DemoImage";

const STILL = "(prefers-reduced-motion: reduce)";

function watchMotion(onChange: () => void) {
  const query = matchMedia(STILL);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

interface CodeRevealProps {
  /** Highlighted code, as HTML from our own snippets */
  code: string;
  path: string;
  name: string;
  /** A GIF to show in place of the children, and a frame of it */
  demo?: { gif: string; still: Picture };
  children: ReactNode;
}

/** Code that turns into the finished app as you scroll. The button switches between the two. */
export function CodeReveal({ code, path, name, demo, children }: CodeRevealProps) {
  const [view, setView] = useState<"scroll" | "code" | "app">("scroll");
  const [choice, setChoice] = useState<boolean>();
  const prefersStill = useSyncExternalStore(
    watchMotion,
    () => matchMedia(STILL).matches,
    () => false,
  );
  const isPlaying = choice ?? !prefersStill;
  const isCode = view === "code";

  return (
    <>
      <div className={`reveal is-${view}`}>
        {demo ? <DemoImage {...demo} isPlaying={choice} /> : children}
        <div
          className="reveal-code"
          role="region"
          aria-label={`Code from ${name}`}
          aria-hidden={!isCode}
          tabIndex={isCode ? 0 : -1}
          dangerouslySetInnerHTML={{ __html: code }}
        />
        <span aria-hidden="true" className="reveal-edge" />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 text-base">
        <button
          type="button"
          onClick={() => setView(isCode ? "app" : "code")}
          className="text-link cursor-pointer py-1.5"
        >
          {isCode ? "Show the app" : "Show the code"}
        </button>
        {demo && !isCode && (
          <button type="button" onClick={() => setChoice(!isPlaying)} className="text-link cursor-pointer py-1.5">
            {isPlaying ? "Pause the demo" : "Play the demo"}
          </button>
        )}
        <span className="code-path">{path}</span>
      </div>
    </>
  );
}
