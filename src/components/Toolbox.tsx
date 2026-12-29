"use client";

import { useState } from "react";
import { toolbox } from "@/data/profile";
import { placesUsing } from "@/data/tools";

/** Skills, with a search that shows where each one was used. */
export function Toolbox() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="mt-16 lg:mt-20">
      <div className="grid grid-cols-2 gap-x-4 gap-y-9 border-t border-rule pt-8 md:grid-cols-4">
        {toolbox.map((group) => (
          <div key={group.label}>
            <h3 className="text-xl font-bold leading-tight">{group.label}</h3>
            <ul className="mt-2">
              {group.items.map((tool) => (
                <li key={tool}>
                  {placesUsing(tool).length > 0 ? (
                    <button
                      type="button"
                      aria-pressed={picked === tool}
                      onClick={() => setPicked(picked === tool ? null : tool)}
                      className="tool"
                    >
                      {tool}
                    </button>
                  ) : (
                    <span className="inline-block py-1 text-ink-soft">{tool}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={`tool-answer ${picked ? "is-open" : ""}`}>
        <div aria-live="polite" className="tool-search">
          {picked === null ? (
            <p>Pick an underlined tool to search for where I used it.</p>
          ) : (
            <>
              <p className="font-code text-[0.9375rem] text-ink-soft">
                <span aria-hidden="true">$ </span>grep -r <span className="text-line-python">&quot;{picked}&quot;</span>
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1">
                {placesUsing(picked).map((place) => (
                  <li key={place.id}>
                    <a href={`#${place.id}`} className="text-link">
                      {place.title}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
