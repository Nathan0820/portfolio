"use client";

import { useState } from "react";
import { lines, projects, type LineId } from "@/data/projects";

interface Station {
  x: number;
  y: number;
  /** How far an interchange reaches, right or down, to cover all of its lines. */
  spanX?: number;
  spanY?: number;
  label: { x: number; y: number; anchor: "start" | "middle" | "end" };
  /** Breaks a long name over several lines. */
  nameLines?: string[];
}

interface MapLayout {
  width: number;
  height: number;
  nameSize: number;
  kindSize: number;
  paths: Record<LineId, string>;
  zones: { label: string; x: number; y: number; width: number; height: number }[];
  nus: Station;
  stations: Record<string, Station>;
  next: Station & { path: string };
}

/*
 * The rules of the map:
 * - Time runs one way, and every project sits in the zone of its year.
 * - The lines keep the order of `lines` and never cross.
 * - The JavaScript line is the straight trunk. Another line only joins it at a project that uses both.
 */

const above = (x: number, y: number) => ({ x, y: y - 40, anchor: "middle" }) as const;

/** Time runs left to right. */
const wide: MapLayout = {
  width: 1152,
  height: 340,
  nameSize: 20,
  kindSize: 16,
  paths: {
    postgres: "M80 135 H340 L405 70 H750 L815 135 H870",
    javascript: "M80 150 H1000",
    python: "M80 165 H140 L197 222 H788 L845 165 H870",
    java: "M80 180 H125 L239 294 H630",
  },
  zones: [
    { label: "2024", x: 0, y: 0, width: 180, height: 340 },
    { label: "2025", x: 180, y: 0, width: 220, height: 340 },
    { label: "2026", x: 400, y: 0, width: 662, height: 340 },
    { label: "Next", x: 1062, y: 0, width: 90, height: 340 },
  ],
  nus: { x: 80, y: 135, spanY: 45, label: above(80, 128) },
  stations: {
    snapmap: { x: 290, y: 135, spanY: 15, label: above(290, 128) },
    vittv: { x: 450, y: 150, label: above(450, 150) },
    "spam-message-detector": { x: 515, y: 222, label: above(515, 222) },
    bznus: { x: 630, y: 294, label: above(630, 294) },
    "deep-asteroids": { x: 712, y: 222, label: above(712, 222) },
    threadnest: { x: 870, y: 135, spanY: 30, label: above(870, 128) },
    leetrick: { x: 1000, y: 150, label: above(1000, 150) },
  },
  next: { x: 1107, y: 150, path: "M1000 150 H1088", label: { x: 1107, y: 192, anchor: "middle" } },
};

/** Time runs top to bottom, for phones. */
const tall: MapLayout = {
  width: 342,
  height: 785,
  nameSize: 16,
  kindSize: 14.5,
  paths: {
    postgres: "M73 60 V210 L56 227 V553 L73 570 V590",
    javascript: "M88 60 V670",
    python: "M103 60 V100 L113 110 H176 L186 120 V545 L176 555 H113 L103 565 V590",
    java: "M118 60 V82 L130 94 H312 L324 106 V410",
  },
  zones: [
    { label: "2024", x: 0, y: 0, width: 342, height: 135 },
    { label: "2025", x: 0, y: 135, width: 342, height: 115 },
    { label: "2026", x: 0, y: 250, width: 342, height: 455 },
    { label: "Next", x: 0, y: 705, width: 342, height: 80 },
  ],
  nus: { x: 73, y: 60, spanX: 45, label: { x: 144, y: 54, anchor: "start" } },
  stations: {
    snapmap: { x: 73, y: 190, spanX: 15, label: { x: 107, y: 187, anchor: "start" } },
    vittv: { x: 88, y: 290, label: { x: 107, y: 287, anchor: "start" } },
    "spam-message-detector": {
      x: 186,
      y: 345,
      label: { x: 205, y: 335, anchor: "start" },
      nameLines: ["Spam Message", "Detector"],
    },
    bznus: { x: 324, y: 410, label: { x: 304, y: 407, anchor: "end" } },
    "deep-asteroids": { x: 186, y: 490, label: { x: 205, y: 487, anchor: "start" } },
    threadnest: { x: 73, y: 590, spanX: 30, label: { x: 128, y: 594, anchor: "start" } },
    leetrick: { x: 88, y: 670, label: { x: 107, y: 667, anchor: "start" } },
  },
  next: { x: 88, y: 745, path: "M88 670 V726", label: { x: 107, y: 742, anchor: "start" } },
};

/** Oldest first, so that keyboard focus follows the map. */
const stops = [...projects].reverse();

const RADIUS = 11.5;

interface StationLinkProps {
  station: Station;
  layout: MapLayout;
  href: string;
  name: string;
  kind: string;
  isDimmed: boolean;
  isPlanned?: boolean;
}

function StationLink({ station, layout, href, name, kind, isDimmed, isPlanned }: StationLinkProps) {
  const { x, y, spanX = 0, spanY = 0, label } = station;
  const box = (radius: number) => ({
    x: x - radius,
    y: y - radius,
    width: spanX + radius * 2,
    height: spanY + radius * 2,
    rx: radius,
  });

  return (
    <a href={href} className={`station ${isDimmed ? "is-dimmed" : ""}`} aria-label={`${name}, ${kind}`}>
      <rect {...box(24)} fill="transparent" />
      <rect {...box(RADIUS)} className="station-mark" strokeDasharray={isPlanned ? "5 4.03" : undefined} />
      <text x={label.x} y={label.y} textAnchor={label.anchor}>
        <tspan className="station-name" fontSize={layout.nameSize}>
          {(station.nameLines ?? [name]).map((part, index) => (
            <tspan key={part} x={label.x} dy={index === 0 ? 0 : "1.1em"}>
              {part}
            </tspan>
          ))}
        </tspan>
        <tspan className="station-kind" fontSize={layout.kindSize} x={label.x} dy="1.25em">
          {kind}
        </tspan>
      </text>
    </a>
  );
}

function MapDrawing({ layout, active, className }: { layout: MapLayout; active: LineId | null; className: string }) {
  const isOff = (id: LineId) => active !== null && active !== id;

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className={className}
      role="group"
      aria-label="Map of my projects, from 2024 to today"
    >
      {layout.zones.map((zone, index) => (
        <g key={zone.label}>
          <rect
            x={zone.x}
            y={zone.y}
            width={zone.width}
            height={zone.height}
            fill={index % 2 === 0 ? "var(--color-platform)" : "#fff"}
          />
          <text x={zone.x + 12} y={zone.y + 24} className="zone-label" fontSize={layout.kindSize}>
            {zone.label}
          </text>
        </g>
      ))}

      <path
        d={layout.next.path}
        className={`map-line map-next ${isOff("javascript") ? "is-dimmed" : ""}`}
        stroke="var(--color-line-javascript)"
      />
      {lines.map((line) => (
        <path
          key={line.id}
          d={layout.paths[line.id]}
          pathLength={1}
          stroke={line.color}
          className={`map-line map-line-draw ${isOff(line.id) ? "is-dimmed" : ""}`}
        />
      ))}

      <g className="train" style={{ offsetPath: `path("${layout.paths.javascript}")` }}>
        <rect x={-19} y={-9} width={38} height={18} rx={5} />
        <path d="M-9 -5 V5 M9 -5 V5" stroke="#fff" strokeWidth={6} />
      </g>

      <StationLink
        layout={layout}
        station={layout.nus}
        href="#education"
        name="NUS"
        kind="Where I study"
        isDimmed={false}
      />
      {stops.map((project) => (
        <StationLink
          key={project.id}
          layout={layout}
          station={layout.stations[project.id]}
          href={`#${project.id}`}
          name={project.title}
          kind={project.kind}
          isDimmed={active !== null && !project.lines.includes(active)}
        />
      ))}
      <StationLink
        layout={layout}
        station={layout.next}
        href="#contact"
        name="Next stop"
        kind="Your team?"
        isDimmed={isOff("javascript")}
        isPlanned
      />
    </svg>
  );
}

export function MetroMap() {
  const [pinned, setPinned] = useState<LineId | null>(null);
  const [hovered, setHovered] = useState<LineId | null>(null);
  const active = hovered ?? pinned;

  return (
    <div className="mt-10">
      <MapDrawing layout={wide} active={active} className="hidden w-full lg:block" />
      <MapDrawing layout={tall} active={active} className="mx-auto w-full max-w-md lg:hidden" />

      <div className="mt-6 lg:mt-5 lg:flex lg:items-start lg:justify-between lg:gap-10">
        <p className="max-w-[30rem] text-base leading-snug text-ink-soft">
          Each line is a technology and each stop is a project, in the order I built them. Where lines meet, the
          project uses them all.
        </p>
        <div role="group" aria-label="Highlight a line on the map" className="mt-3 flex flex-wrap gap-x-6 lg:-mt-2 lg:shrink-0 lg:flex-nowrap">
          {lines.map((line) => (
            <button
              key={line.id}
              type="button"
              aria-pressed={pinned === line.id}
              onClick={() => setPinned(pinned === line.id ? null : line.id)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(line.id)}
              onPointerLeave={() => setHovered(null)}
              className="group flex min-h-11 cursor-pointer items-center gap-2.5 text-base font-bold"
            >
              <span aria-hidden="true" className="h-2.5 w-7 rounded-full" style={{ background: line.color }} />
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
