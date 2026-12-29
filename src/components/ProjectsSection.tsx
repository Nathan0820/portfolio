import Image from "next/image";
import { lines, projects, type LineId, type Project } from "@/data/projects";
import { snippets } from "@/data/snippets";
import { highlight } from "@/lib/highlight";
import { CodeReveal } from "./CodeReveal";
import { FIRST_COMMIT, GitGraph } from "./GitGraph";
import { StatusBar } from "./StatusBar";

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

async function Shots({ project }: { project: Project }) {
  const { image, gif, phoneImage, featured } = project;
  const snippet = snippets[project.id];
  const isPortrait = image.height > image.width;
  return (
    <div className="shots relative">
      <div className={phoneImage ? "sm:w-[86%]" : isPortrait ? "max-w-[19rem] [--code-size:0.71rem]" : ""}>
        <CodeReveal
          code={await highlight(snippet)}
          path={snippet.path}
          name={project.title}
          demo={gif ? { gif, still: image } : undefined}
        >
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes={featured ? "(min-width: 75rem) 64rem, 90vw" : "(min-width: 64rem) 32rem, 90vw"}
            className="h-auto w-full"
          />
        </CodeReveal>
      </div>
      {phoneImage && (
        <Image
          src={phoneImage.src}
          width={phoneImage.width}
          height={phoneImage.height}
          alt={phoneImage.alt}
          sizes="14rem"
          className="phone-shot absolute right-0 top-[8%] hidden h-auto w-[23%] rounded-2xl border-4 border-rule sm:block"
        />
      )}
    </div>
  );
}

function ProjectEntry({ project, commit }: { project: Project; commit: number }) {
  const { featured } = project;
  return (
    <li id={project.id} className="commit">
      <GitGraph commit={commit} />

      <article
        className={`grid gap-x-12 gap-y-7 pb-20 pt-5 md:pt-6 lg:pb-28 ${
          featured ? "lg:grid-cols-2" : "lg:grid-cols-[1fr_1.1fr] lg:items-start"
        }`}
      >
        <div>
          <h3
            className={`font-code font-bold leading-[1.15] tracking-[-0.04em] ${
              featured ? "text-3xl md:text-[2.5rem]" : "text-[1.6rem] md:text-3xl"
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
      <p className="mt-4 max-w-[38rem] text-base font-medium">{project.tags.join(", ")}</p>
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
          aria-label={`View ${project.title} on GitHub`}
          className="text-link py-2"
        >
          View on GitHub
        </a>
      </p>
    </>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="overflow-x-clip pb-6 pt-16 lg:pt-24">
      <div className="wrap">
        <h2 className="section-heading">Everything I&apos;ve built</h2>
        <p className="mt-5 max-w-[38rem] text-xl text-ink-soft">
          Newest first, like a git log. Where branches merge, the project uses them all.
        </p>

        <div className="graph mt-10 lg:mt-14">
          <div aria-hidden="true" className="graph-ahead">
            <div>
              <span />
            </div>
          </div>
          <ol>
            {projects.map((project, index) => (
              <ProjectEntry key={project.id} project={project} commit={index} />
            ))}
          </ol>
          <div id="first-commit" className="commit pb-16 pt-6">
            <GitGraph commit={FIRST_COMMIT} />
            <p className="text-xl font-semibold leading-snug">
              First commit: Computer Science at NUS, August 2024.{" "}
              <a href="#education" className="text-link">
                See what I study
              </a>
            </p>
          </div>
          <StatusBar />
        </div>
      </div>
    </section>
  );
}
