"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { Tools } from "./Tools";

/** Millions of requests sent. Each of the 10,000 dots stands for about 1,000 of them. */
const SENT = 10.7;

/** At 99.99%, everything that failed fits in one dot. */
const shapes = [
  { id: "wide", columns: 200, rows: 50, failed: { x: 137, y: 31 }, className: "hidden md:block" },
  { id: "tall", columns: 100, rows: 100, failed: { x: 63, y: 58 }, className: "md:hidden" },
];

/** How close a click must land to the failed dot, in pixels */
const REACH = 16;
const DURATION = 2800;

const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function LoadTest() {
  const [isFound, setIsFound] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);

  const replay = useCallback(() => {
    if (prefersStill()) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const time = Math.min(1, Math.max(0, (now - start) / DURATION));
      const sent = 1 - (1 - time) ** 3;
      root.current?.style.setProperty("--sent", String(sent));
      if (counter.current) counter.current.textContent = (SENT * sent).toFixed(1);
      if (time < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        replay();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [replay]);

  const look = (event: MouseEvent<SVGSVGElement>, shape: (typeof shapes)[number]) => {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = box.width / shape.columns;
    const distance = Math.hypot(
      event.clientX - box.left - (shape.failed.x + 0.5) * scale,
      event.clientY - box.top - (shape.failed.y + 0.5) * scale,
    );
    if (distance <= REACH) setIsFound(true);
  };

  return (
    <article ref={root}>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
        <h3 className="work-claim is-large">
          <span className="sr-only">{SENT}</span>
          <span ref={counter} aria-hidden="true" className="inline-block min-w-[4ch] text-line-python">
            {SENT}
          </span>{" "}
          million requests, and 99.99% succeeded
        </h3>
        <div>
          <p className="max-w-[36rem] text-ink-soft">
            I load-tested the production platform before it went live: 13 workflows, with 300 to 500 simulated users at
            once. It met every pass or fail criterion in the client&apos;s tender.
          </p>
          <Tools names={["JMeter"]} />
        </div>
      </div>

      <div className="mt-8">
        {shapes.map((shape) => {
          const { x, y } = shape.failed;
          return (
            <svg
              key={shape.id}
              viewBox={`0 0 ${shape.columns} ${shape.rows}`}
              role="img"
              aria-label="A grid of 10,000 dots, each standing for about 1,000 requests. A single dot has failed."
              onClick={(event) => look(event, shape)}
              className={`request-grid w-full ${shape.className}`}
            >
              <defs>
                {["waiting", "sent"].map((state) => (
                  <pattern key={state} id={`${state}-${shape.id}`} width="1" height="1" patternUnits="userSpaceOnUse">
                    <circle
                      cx="0.5"
                      cy="0.5"
                      r="0.38"
                      fill={state === "sent" ? "var(--color-line-python)" : "var(--color-rule)"}
                    />
                  </pattern>
                ))}
              </defs>
              <rect width={shape.columns} height={shape.rows} fill={`url(#waiting-${shape.id})`} />
              <g className="requests-sent">
                <rect width={shape.columns} height={shape.rows} fill={`url(#sent-${shape.id})`} />
                <rect x={x} y={y} width="1" height="1" fill="var(--color-panel)" />
                <circle cx={x + 0.5} cy={y + 0.5} r="0.5" fill="var(--color-line-javascript)" />
              </g>
              {isFound && <circle cx={x + 0.5} cy={y + 0.5} r="3" className="request-ring" />}
            </svg>
          );
        })}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          <p aria-live="polite" className="max-w-[48rem]">
            {isFound
              ? "There it is. The other 9,999 dots all succeeded."
              : "Each dot is about 1,000 requests, and all the failures fit in one of them. Can you spot it?"}
          </p>
          <button type="button" onClick={() => setIsFound(!isFound)} className="text-link cursor-pointer py-2">
            {isFound ? "Hide it again" : "Show me"}
          </button>
          <button type="button" onClick={replay} className="text-link cursor-pointer py-2 motion-reduce:hidden">
            Replay the test
          </button>
        </div>
      </div>
    </article>
  );
}
