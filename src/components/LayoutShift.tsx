"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** How long the late part of the page takes to arrive, in milliseconds */
const DELAY = 900;

/** `isSteady` keeps space for the chart before it arrives, which is what stops the jump. */
function Page({ isSteady, isLoaded }: { isSteady: boolean; isLoaded: boolean }) {
  return (
    <div aria-hidden="true" className={`shift-page ${isLoaded ? "is-loaded" : ""}`}>
      <span className="shift-title" />
      {(isSteady || isLoaded) && (
        <span className={`shift-chart ${isLoaded ? "" : "is-waiting"}`}>
          {isLoaded && [45, 70, 55, 90, 65, 80].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
        </span>
      )}
      <span className={`shift-rows ${!isSteady && isLoaded ? "has-jumped" : ""}`}>
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

/** Two copies of the same page load, one that jumps and one that holds still. */
export function LayoutShift() {
  const [isLoaded, setIsLoaded] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const load = useCallback(() => {
    window.clearTimeout(timer.current);
    setIsLoaded(false);
    timer.current = window.setTimeout(() => setIsLoaded(true), DELAY);
  }, []);

  useEffect(() => {
    if (!root.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { threshold: 0.7 },
    );
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer.current);
    };
  }, [load]);

  return (
    <div ref={root}>
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {[
          { name: "Before", isSteady: false, shift: 1 },
          { name: "After", isSteady: true, shift: 0.16 },
        ].map(({ name, isSteady, shift }) => (
          <div key={name}>
            <p className="mb-2 font-bold">{name}</p>
            <Page isSteady={isSteady} isLoaded={isLoaded} />
            <p className="mt-3 text-base text-ink-soft">
              Layout shift<span className="sr-only">: {shift * 100}% of what it was</span>
            </p>
            <span aria-hidden="true" className="meter mt-1.5">
              <span
                style={{
                  width: `${shift * 100}%`,
                  background: isSteady ? "var(--color-line-python)" : "var(--color-line-javascript)",
                }}
              />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6">
        <button type="button" onClick={load} className="text-link cursor-pointer py-2">
          Load both again
        </button>
        <p className="text-base text-ink-soft">A sketch of the effect, not the client&apos;s dashboard.</p>
      </div>
    </div>
  );
}
