"use client";

import { useState, type MouseEvent } from "react";

/** Both shapes hold exactly 10,000 dots, one of which fails: a success rate of 99.99%. */
const shapes = [
  { id: "wide", columns: 200, rows: 50, failed: { x: 137, y: 31 }, className: "hidden md:block" },
  { id: "tall", columns: 100, rows: 100, failed: { x: 63, y: 58 }, className: "md:hidden" },
];

/** How close a click must land to the failed dot, in pixels */
const REACH = 16;

export function RequestGrid() {
  const [isFound, setIsFound] = useState(false);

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
    <div>
      {shapes.map((shape) => {
        const { x, y } = shape.failed;
        return (
          <svg
            key={shape.id}
            viewBox={`0 0 ${shape.columns} ${shape.rows}`}
            role="img"
            aria-label="A grid of 10,000 dots, one for each request. A single dot has failed."
            onClick={(event) => look(event, shape)}
            className={`request-grid w-full ${shape.className}`}
          >
            <defs>
              <pattern id={`dots-${shape.id}`} width="1" height="1" patternUnits="userSpaceOnUse">
                <circle cx="0.5" cy="0.5" r="0.38" fill="var(--color-line-python)" />
              </pattern>
            </defs>
            <rect width={shape.columns} height={shape.rows} fill={`url(#dots-${shape.id})`} />
            <rect x={x} y={y} width="1" height="1" fill="var(--color-panel)" />
            <circle cx={x + 0.5} cy={y + 0.5} r="0.5" fill="var(--color-line-javascript)" />
            {isFound && <circle cx={x + 0.5} cy={y + 0.5} r="3" className="request-ring" />}
          </svg>
        );
      })}
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <p aria-live="polite" className="max-w-[40rem] leading-normal">
          {isFound
            ? "There it is. At 99.99%, only 1 request in 10,000 goes wrong."
            : "These are 10,000 requests. At 99.99%, just one of them fails. Can you spot it?"}
        </p>
        <button type="button" onClick={() => setIsFound(!isFound)} className="text-link cursor-pointer py-2">
          {isFound ? "Hide it again" : "Show me"}
        </button>
      </div>
    </div>
  );
}
