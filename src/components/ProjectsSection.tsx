import type { CSSProperties } from "react";
import Image from "next/image";
import { lines, projects, type LineId, type Project } from "@/data/projects";
import { OnboardDisplay } from "./OnboardDisplay";

/*
 * The rail is the map from the top of the page, turned to run downwards. Positions are in rail units,
 * which globals.css scales for phones. Each line keeps to its own track, and swings in beside
 * JavaScript at a stop that it shares. Even numbers keep the tracks on whole pixels on phones.
 */
const RAIL_WIDTH = 126;
const BEND_HEIGHT = 56;
const ownTrack: Record<LineId, number> = { postgres: 14, javascript: 48, python: 84, java: 112 };
const sharedTrack: Record<LineId, number> = { postgres: 32, javascript: 48, python: 64, java: 80 };

/** The final stop, after the oldest project. Every line runs down to it. */
const NUS = projects.length;

const linesAt = (stop: number): LineId[] =>
  stop === NUS ? lines.map((line) => line.id) : projects[stop].lines;

const trackAt = (id: LineId, stop: number) => {
  const served = linesAt(stop);
  return served.length > 1 && served.includes(id) ? sharedTrack[id] : ownTrack[id];
};

/** A line runs from its newest project down to NUS. */
function lineRunsAt(id: LineId, stop: number) {
  return projects.findIndex((project) => project.lines.includes(id)) <= stop;
}

const vars = (values: Record<string, number>) => values as CSSProperties;

function bend(from: number, to: number) {
  const slope = Math.abs(to - from);
  const start = (BEND_HEIGHT - slope) / 2;
  return `M${from} -1 V${start} L${to} ${start + slope} V${BEND_HEIGHT + 1}`;
}

function Rail({ stop }: { stop: number }) {
  const running = lines.filter((line) => lineRunsAt(line.id, stop));
  const served = linesAt(stop).map((id) => trackAt(id, stop));
  const from = Math.min(...served);

  return (
    <div aria-hidden="true">
      {running.map((line) => {
        const startsHere = !lineRunsAt(line.id, stop - 1);
        const shape = stop === NUS ? "track-end" : startsHere ? "track-start" : "";
        return (
          <span
            key={line.id}
            className={`track ${shape}`}
            style={{ ...vars({ "--x": trackAt(line.id, stop) }), background: line.color }}
          />
        );
      })}
      {stop < NUS && (
        <svg viewBox={`0 0 ${RAIL_WIDTH} ${BEND_HEIGHT}`} className="track-bend">
          {running.map((line) => (
            <path key={line.id} d={bend(trackAt(line.id, stop), trackAt(line.id, stop + 1))} stroke={line.color} />
          ))}
        </svg>
      )}
      <span className="stop-mark" style={vars({ "--x": from, "--span": Math.max(...served) - from })} />
    </div>
  );
}

function LineNames({ on }: { on: LineId[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base font-bold">
      {lines
        .filter((line) => on.includes(line.id))
        .map((line) => (
          <li key={line.id} className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-5 rounded-full" style={{ background: line.color }} />
            {line.name}
          </li>
        ))}
    </ul>
  );
}

/** Train doors in the colours of the project's lines. They slide open as you reach the stop. */
function Doors({ on }: { on: LineId[] }) {
  const colorOf = (id: LineId) => lines.find((line) => line.id === id)?.color;
  return (
    <>
      <span aria-hidden="true" className="door door-left" style={{ background: colorOf(on[0]) }} />
      <span aria-hidden="true" className="door door-right" style={{ background: colorOf(on[on.length - 1]) }} />
    </>
  );
}

function Shots({ project }: { project: Project }) {
  const { image, phoneImage, featured } = project;
  return (
    <div className="doorway relative">
      <div
        className={`relative overflow-clip rounded-lg border border-rule bg-platform ${phoneImage ? "sm:w-[86%]" : ""}`}
      >
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes={featured ? "(min-width: 75rem) 64rem, 90vw" : "(min-width: 64rem) 32rem, 90vw"}
          className="h-auto w-full"
        />
        <Doors on={project.lines} />
      </div>
      {phoneImage && (
        <Image
          src={phoneImage.src}
          width={phoneImage.width}
          height={phoneImage.height}
          alt={phoneImage.alt}
          sizes="14rem"
          className="steps-off absolute -bottom-8 right-0 hidden h-auto w-[23%] rounded-2xl border-4 border-ink sm:block"
        />
      )}
    </div>
  );
}

function ProjectStop({ project, stop }: { project: Project; stop: number }) {
  const { featured } = project;
  return (
    <li id={project.id} className="stop">
      <Rail stop={stop} />

      <article
        className={`grid gap-x-12 gap-y-7 pb-20 pt-5 md:pt-6 lg:pb-28 ${
          featured ? "lg:grid-cols-2" : "lg:grid-cols-[1fr_1.1fr] lg:items-start"
        }`}
      >
        <div>
          <h3
            className={`font-extrabold leading-[1.05] tracking-[-0.02em] ${
              featured ? "text-4xl md:text-5xl" : "text-3xl md:text-[2.5rem]"
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-2 text-base text-ink-soft">
            {project.kind}, {project.date}
          </p>
          <LineNames on={project.lines} />
          <p className="mt-4 max-w-[38rem] text-xl font-semibold leading-snug">{project.summary}</p>
          {!featured && <Details project={project} />}
        </div>
        {featured && (
          <div className="lg:pt-3">
            <Details project={project} />
          </div>
        )}
        <div className={featured ? "lg:col-span-2" : "lg:pt-2"}>
          <Shots project={project} />
        </div>
      </article>
    </li>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <ul className={`max-w-[38rem] space-y-2 text-ink-soft ${project.featured ? "" : "mt-4"}`}>
        {project.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      <p className="mt-4 max-w-[38rem] text-base font-semibold">{project.tags.join(", ")}</p>
      <p className="mt-3 flex flex-wrap gap-x-6">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link py-2">
            Open {project.title}
          </a>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View the code for ${project.title}`}
          className="text-link py-2"
        >
          View the code
        </a>
      </p>
    </>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-rule pb-6 pt-16 lg:pt-24">
      <div className="wrap">
        <h2 className="section-heading">Every stop so far</h2>
        <p className="mt-4 text-xl text-ink-soft">Newest first. Ride the line back to where it started.</p>

        <div className="route mt-10 lg:mt-14">
          <div aria-hidden="true" className="track-ahead">
            <div>
              <span />
            </div>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="train-track">
              <div className="scroll-train" />
            </div>
            <ol>
              {projects.map((project, index) => (
                <ProjectStop key={project.id} project={project} stop={index} />
              ))}
            </ol>
          </div>
          <div id="nus" className="stop pb-16 pt-6">
            <Rail stop={NUS} />
            <p className="text-xl font-semibold leading-snug">
              It all starts at NUS in 2024.{" "}
              <a href="#education" className="text-link">
                See what I study
              </a>
            </p>
          </div>
          <OnboardDisplay />
        </div>
      </div>
    </section>
  );
}
