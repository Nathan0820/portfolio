"use client";

import { useState } from "react";
import { toolbox } from "@/data/profile";
import { projectsUsing } from "@/data/tools";

/** Four grab handles on the carriage rail, each holding a group of tools. */
export function Toolbox() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="mt-16 lg:mt-20">
      <div className="handles">
        {toolbox.map((group) => (
          <div key={group.label} className="handle-group">
            <svg aria-hidden="true" viewBox="0 0 72 124" className="handle">
              <path d="M36 5 V62" strokeWidth="11" />
              <path d="M36 60 L62 106 Q66 116 56 116 H16 Q6 116 10 106 Z" strokeWidth="8" strokeLinejoin="round" />
            </svg>
            <h3 className="mt-3 text-xl font-extrabold leading-tight">{group.label}</h3>
            <ul className="mt-1.5">
              {group.items.map((tool) => (
                <li key={tool}>
                  {projectsUsing(tool).length > 0 ? (
                    <button
                      type="button"
                      aria-pressed={picked === tool}
                      onClick={() => setPicked(picked === tool ? null : tool)}
                      className="tool"
                    >
                      {tool}
                    </button>
                  ) : (
                    <span className="inline-block py-1">{tool}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="tool-answer">
        {picked === null ? (
          "Pick an underlined tool to see where I used it."
        ) : (
          <>
            {picked} stops at{" "}
            {projectsUsing(picked).map((project, index, all) => (
              <span key={project.id}>
                {index > 0 && (index === all.length - 1 ? " and " : ", ")}
                <a href={`#${project.id}`} className="text-link">
                  {project.title}
                </a>
              </span>
            ))}
            .
          </>
        )}
      </p>
    </div>
  );
}
