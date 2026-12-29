"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";

const commits = [
  ...projects.map((project) => ({ id: project.id, name: project.title })),
  { id: "first-commit", name: "First commit" },
];

/** Shows the project in the middle of the screen, and jumps to any other. */
export function StatusBar() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const arrived = entries.find((entry) => entry.isIntersecting);
        if (arrived) setCurrent(commits.findIndex((commit) => commit.id === arrived.target.id));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    commits.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Jump to a project" className="status-bar">
      <p className="status-command">
        <span className="text-ink-soft">git checkout </span>
        <span key={current} className="status-name">
          {commits[current].id}
        </span>
      </p>
      <ol className="flex">
        {commits.map((commit, index) => (
          <li key={commit.id} className="flex-1">
            <a
              href={`#${commit.id}`}
              aria-label={commit.name}
              aria-current={index === current ? "step" : undefined}
              className={`status-step ${index < current ? "is-passed" : ""}`}
            >
              <span className="status-tip" aria-hidden="true">
                {commit.name}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
