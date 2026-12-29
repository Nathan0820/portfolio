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
  /** NUS, where the lines begin. */
  origin: StationSpot;
  stations: Record<string, StationSpot>;
  next: { path: string; spot: StationSpot };
}

const above = { dx: 0, dy: -42, anchor: "middle" } as const;
const below = { dx: 0, dy: 40, anchor: "middle" } as const;
const beside = { dx: 24, dy: -2, anchor: "start" } as const;

/** Time runs left to right. */
const wide: MapLayout = {
  viewBox: "130 34 1060 424",
  nameSize: 20,
  kindSize: 16,
  paths: {
    postgres: "M290 180 H880",
    javascript: "M150 285 V220 L190 180 H290 L360 110 H810 L880 180 L950 110 H1030",
    python: "M150 285 V350 L190 390 H710 L880 220 V180",
    java: "M150 285 H580",
  },
  origin: { x: 150, y: 285, dx: 24, dy: 36, anchor: "start" },
  stations: {
    snapmap: { x: 290, y: 180, ...below, dy: 42 },
    vittv: { x: 440, y: 110, ...above },
    "spam-message-detector": { x: 480, y: 390, ...below },
    bznus: { x: 580, y: 285, ...below },
    "deep-asteroids": { x: 680, y: 390, ...below },
    threadnest: { x: 880, y: 180, dx: 32, dy: 8, anchor: "start" },
    leetrick: { x: 1030, y: 110, ...above },
  },
  next: { path: "M1030 110 H1118", spot: { x: 1140, y: 110, ...below } },
};

/** Time runs top to bottom along each line, for phones. */
const tall: MapLayout = {
  viewBox: "54 0 326 684",
  nameSize: 17,
  kindSize: 14.5,
  paths: {
    postgres: "M80 165 H135 L170 200 V410 L80 500",
    javascript: "M80 60 V600",
    python: "M80 60 L105 85 H200 L225 110 V395 L120 500 H80",
    java: "M80 60 H225 L250 85 V125",
  },
  origin: { x: 80, y: 60, dx: -18, dy: -42, anchor: "start" },
  stations: {
    snapmap: { x: 80, y: 165, dx: 20, dy: -41, anchor: "start" },
    vittv: { x: 80, y: 255, dx: 20, dy: -2, anchor: "start" },
    bznus: { x: 250, y: 125, ...beside },
    "spam-message-detector": { x: 225, y: 235, ...beside, nameLines: ["Spam Message", "Detector"] },
    "deep-asteroids": { x: 225, y: 335, ...beside },
    threadnest: { x: 80, y: 500, dx: 26, dy: 32, anchor: "start" },
    leetrick: { x: 80, y: 590, ...beside },
  },
  next: { path: "M80 590 V635", spot: { x: 80, y: 660, ...beside } },
};

/** Oldest first, so that keyboard focus follows the map. */
const stops = [...projects].reverse();

function MapDrawing({ layout, active, className }: { layout: MapLayout; active: LineId | null; className: string }) {
  const { origin, next } = layout;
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

      <a href="#education" className={`station ${active === "postgres" ? "is-dimmed" : ""}`} aria-label="NUS, where I study">
        <circle cx={origin.x} cy={origin.y} r={24} fill="transparent" />
        <circle cx={origin.x} cy={origin.y} r={17} className="station-mark" />
        {label(origin, "NUS", "Where I study")}
      </a>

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
