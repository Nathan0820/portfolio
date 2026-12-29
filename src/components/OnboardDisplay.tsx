"use client";

import { useEffect, useState } from "react";
import { lines, projects, type Project } from "@/data/projects";

const stops = [...projects.map((project) => ({ id: project.id, name: project.title })), { id: "nus", name: "NUS" }];

const listOf = new Intl.ListFormat("en", { type: "conjunction" });

/** The train rides the JavaScript line, so an interchange offers the other lines. */
function announcement(index: number) {
  const project: Project | undefined = projects[index];
  if (!project) return "Last stop. Thanks for riding!";
  if (project.lines.length > 1) {
    const others = lines.filter((line) => line.id !== "javascript" && project.lines.includes(line.id));
    return `Change for ${listOf.format(others.map((line) => line.name))}`;
  }
  return `Next stop: ${stops[index + 1].name}`;
}

/** The sign above the doors: shows the stop beside the train, and jumps to any other. */
export function OnboardDisplay() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // Only the stop that crosses the middle of the screen, where the train is, intersects.
    const observer = new IntersectionObserver(
      (entries) => {
        const arrived = entries.find((entry) => entry.isIntersecting);
        if (arrived) setCurrent(stops.findIndex((stop) => stop.id === arrived.target.id));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    stops.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Project stops" className="onboard">
      <div key={current} className="onboard-text">
        <p className="truncate text-lg font-extrabold leading-tight sm:text-xl">{stops[current].name}</p>
        <p className="truncate text-[0.9375rem] leading-snug text-line-java">{announcement(current)}</p>
      </div>
      <ol className="onboard-stops">
        <li aria-hidden="true" className="onboard-train" style={{ left: `${((current + 0.5) / stops.length) * 100}%` }} />
        {stops.map((stop, index) => (
          <li key={stop.id} className="flex-1">
            <a
              href={`#${stop.id}`}
              aria-label={stop.name}
              aria-current={index === current ? "step" : undefined}
              className={`onboard-stop ${index < current ? "is-passed" : ""}`}
            >
              <span className="onboard-name" aria-hidden="true">
                {stop.name}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
