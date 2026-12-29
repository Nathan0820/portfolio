"use client";

import { useState } from "react";
import { lines, projects, type LineId } from "@/data/projects";

type Anchor = "start" | "middle";

interface StationSpot {
  x: number;
  y: number;
  /** Where the name goes, relative to the station. */
  dx: number;
  dy: number;
  anchor: Anchor;
  /** Breaks a long name over several lines. */
  nameLines?: string[];
}

interface MapLayout {
  viewBox: string;
  nameSize: number;
  kindSize: number;
  paths: Record<LineId, string>;
  stations: Record<string, StationSpot>;
  next: { path: string; spot: StationSpot };
}

const above = { dx: 0, dy: -52, anchor: "middle" } as const;
const below = { dx: 0, dy: 40, anchor: "middle" } as const;
const beside = { dx: 24, dy: -2, anchor: "start" } as const;

/** Time runs left to right. */
const wide: MapLayout = {
  viewBox: "106 34 1084 424",
  nameSize: 20,
  kindSize: 16,
  paths: {
    postgres: "M150 180 V210 L220 280 H780 L880 180",
    javascript: "M150 180 H240 L310 110 H730 L800 180 H940 L1010 110 H1030",
    python: "M420 390 H710 L880 220 V180",
    java: "M490 195 H630",
  },
  stations: {
    snapmap: { x: 150, y: 180, ...above },
    vittv: { x: 400, y: 110, ...above, dy: -42 },
    "spam-message-detector": { x: 420, y: 390, ...below },
    bznus: { x: 560, y: 195, ...below },
    "deep-asteroids": { x: 660, y: 390, ...below },
    threadnest: { x: 880, y: 180, ...above },
    leetrick: { x: 1030, y: 110, ...above, dy: -42 },
  },
  next: { path: "M1030 110 H1118", spot: { x: 1140, y: 110, ...below } },
};

/** Time runs top to bottom, for phones. */
const tall: MapLayout = {
  viewBox: "54 4 326 668",
  nameSize: 17,
  kindSize: 14.5,
  paths: {
    postgres: "M80 60 H125 L170 105 V400 L80 490",
    javascript: "M80 60 V590",
    python: "M230 205 V380 L120 490 H80",
    java: "M230 118 V170",
  },
  stations: {
    snapmap: { x: 80, y: 60, dx: -18, dy: -42, anchor: "start" },
    vittv: { x: 80, y: 180, dx: 20, dy: -2, anchor: "start" },
    bznus: { x: 230, y: 144, ...beside },
    "spam-message-detector": { x: 230, y: 225, ...beside, nameLines: ["Spam Message", "Detector"] },
    "deep-asteroids": { x: 230, y: 325, ...beside },
    threadnest: { x: 80, y: 490, dx: 26, dy: 32, anchor: "start" },
    leetrick: { x: 80, y: 580, ...beside },
  },
  next: { path: "M80 580 V625", spot: { x: 80, y: 650, ...beside } },
};

/** Oldest first, so that keyboard focus follows the map. */
const stops = [...projects].reverse();

function MapDrawing({ layout, active, className }: { layout: MapLayout; active: LineId | null; className: string }) {
  const { next } = layout;
  const label = (spot: StationSpot, name: string, kind: string) => (
    <text x={spot.x + spot.dx} y={spot.y + spot.dy} textAnchor={spot.anchor}>
      <tspan className="station-name" fontSize={layout.nameSize}>
        {(spot.nameLines ?? [name]).map((part, index) => (
          <tspan key={part} x={spot.x + spot.dx} dy={index === 0 ? 0 : "1.1em"}>
            {part}
          </tspan>
        ))}
      </tspan>
      <tspan className="station-kind" fontSize={layout.kindSize} x={spot.x + spot.dx} dy="1.25em">
        {kind}
      </tspan>
    </text>
  );

  return (
    <svg viewBox={layout.viewBox} className={className} role="group" aria-label="Map of my projects">
      <path
        d={next.path}
        className={`map-line map-next ${active && active !== "javascript" ? "is-dimmed" : ""}`}
        stroke="var(--color-line-javascript)"
      />
      {lines.map((line) => (
        <path
          key={line.id}
          d={layout.paths[line.id]}
          pathLength={1}
          stroke={line.color}
          className={`map-line map-line-draw ${active && active !== line.id ? "is-dimmed" : ""}`}
        />
      ))}

      <g className="train" style={{ offsetPath: `path("${layout.paths.javascript}")` }}>
        <rect x={-19} y={-9} width={38} height={18} rx={5} />
        <path d="M-9 -5 V5 M9 -5 V5" stroke="#fff" strokeWidth={6} />
      </g>

      {stops.map((project) => {
        const spot = layout.stations[project.id];
        const isInterchange = project.lines.length > 1;
        const isDimmed = active !== null && !project.lines.includes(active);
        return (
          <a
            key={project.id}
            href={`#${project.id}`}
            className={`station ${isDimmed ? "is-dimmed" : ""}`}
            aria-label={`${project.title}, ${project.kind}`}
          >
            <circle cx={spot.x} cy={spot.y} r={24} fill="transparent" />
            <circle cx={spot.x} cy={spot.y} r={isInterchange ? 17 : 11} className="station-mark" />
            {label(spot, project.title, project.kind)}
          </a>
        );
      })}

      <a href="#contact" className={`station ${active ? "is-dimmed" : ""}`} aria-label="Next stop: your team? Contact me">
        <circle cx={next.spot.x} cy={next.spot.y} r={24} fill="transparent" />
        <circle cx={next.spot.x} cy={next.spot.y} r={11} className="station-mark" strokeDasharray="5 3.64" />
        {label(next.spot, "Next stop", "Your team?")}
      </a>
    </svg>
  );
}

export function MetroMap() {
  const [pinned, setPinned] = useState<LineId | null>(null);
  const [hovered, setHovered] = useState<LineId | null>(null);
  const active = hovered ?? pinned;

  return (
    <div className="relative mt-10 lg:mt-8">
      <MapDrawing layout={wide} active={active} className="hidden w-full lg:block" />
      <MapDrawing layout={tall} active={active} className="mx-auto w-full max-w-md lg:hidden" />

      <div className="mt-8 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-68">
        <p className="text-base leading-snug text-ink-soft">
          Each line is a technology and each stop is a project. Where lines meet, the project uses them all.
        </p>
        <div role="group" aria-label="Highlight a line on the map" className="mt-3 flex flex-wrap gap-x-5 lg:block">
          {lines.map((line) => (
            <button
              key={line.id}
              type="button"
              aria-pressed={pinned === line.id}
              onClick={() => setPinned(pinned === line.id ? null : line.id)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(line.id)}
              onPointerLeave={() => setHovered(null)}
              className="group flex min-h-11 cursor-pointer items-center gap-3 text-base font-bold lg:min-h-8"
            >
              <span aria-hidden="true" className="h-2.5 w-8 rounded-full" style={{ background: line.color }} />
              <span className="decoration-2 underline-offset-4 group-hover:underline group-aria-pressed:underline">
                {line.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
