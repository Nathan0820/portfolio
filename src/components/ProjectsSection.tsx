import type { CSSProperties } from "react";
import Image from "next/image";
import { lines, projects, type LineId, type Project } from "@/data/projects";

const vars = (values: Record<string, number>) => values as CSSProperties;
const laneOf = (id: LineId) => lines.findIndex((line) => line.id === id);

/** The lines that run on past their oldest project to the final stop, NUS. */
const fromNus: LineId[] = ["javascript", "python", "java"];

/** The first and last stop of each line. */
const runs = lines.map((line) => {
  const stops = projects.flatMap((project, index) => (project.lines.includes(line.id) ? [index] : []));
  return { line, first: stops[0], last: fromNus.includes(line.id) ? projects.length : stops[stops.length - 1] };
});

function Lanes({ stop }: { stop: number }) {
  return runs.map(({ line, first, last }, lane) => {
    if (stop < first || stop > last) return null;
    const shape = stop === first ? "lane-start" : stop === last ? "lane-end" : "";
    return (
      <span
        key={line.id}
        aria-hidden="true"
        className={`lane ${shape}`}
        style={{ ...vars({ "--i": lane }), background: line.color }}
      />
    );
  });
}

function StopMark({ on }: { on: LineId[] }) {
  const served = on.map(laneOf);
  const from = Math.min(...served);
  return (
    <span aria-hidden="true" className="stop-mark" style={vars({ "--from": from, "--span": Math.max(...served) - from })} />
  );
}

function Shots({ project }: { project: Project }) {
  const { image, phoneImage, featured } = project;
  return (
    <div className="relative">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes={featured ? "(min-width: 75rem) 64rem, 90vw" : "(min-width: 64rem) 32rem, 90vw"}
        className={`h-auto w-full rounded-lg border border-rule bg-platform ${phoneImage ? "sm:w-[86%]" : ""}`}
      />
      {phoneImage && (
        <Image
          src={phoneImage.src}
          width={phoneImage.width}
          height={phoneImage.height}
          alt={phoneImage.alt}
          sizes="14rem"
          className="absolute -bottom-8 right-0 hidden h-auto w-[23%] rounded-2xl border-4 border-ink sm:block"
        />
      )}
    </div>
  );
}

function ProjectStop({ project, stop }: { project: Project; stop: number }) {
  const { featured } = project;
  return (
    <li id={project.id} className="stop">
      <Lanes stop={stop} />
      <StopMark on={project.lines} />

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
    <section id="projects" className="border-t border-rule pt-16 lg:pt-24">
      <div className="wrap">
        <h2 className="section-heading">Every stop so far</h2>
        <p className="mt-4 text-xl text-ink-soft">Newest first. The coloured lines show what each project is built with.</p>

        <div className="route mt-10 lg:mt-14">
          <div aria-hidden="true" className="train-track">
            <div className="scroll-train" />
          </div>
          <ol>
            {projects.map((project, index) => (
              <ProjectStop key={project.id} project={project} stop={index} />
            ))}
            <li className="stop pb-20 pt-6 lg:pb-24">
              <Lanes stop={projects.length} />
              <StopMark on={fromNus} />
              <p className="text-xl font-semibold leading-snug">
                It all starts at NUS in 2024.{" "}
                <a href="#education" className="text-link">
                  See what I study
                </a>
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
