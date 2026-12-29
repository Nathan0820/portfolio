"use client";

import { useState, type ReactNode } from "react";

interface CodeRevealProps {
  /** Highlighted code, as HTML from our own snippets */
  code: string;
  path: string;
  name: string;
  children: ReactNode;
}

/** Code that turns into the finished app as you scroll. The button switches between the two. */
export function CodeReveal({ code, path, name, children }: CodeRevealProps) {
  const [view, setView] = useState<"scroll" | "code" | "app">("scroll");
  const isCode = view === "code";

  return (
    <>
      <div className={`reveal is-${view}`}>
        {children}
        <div
          className="reveal-code"
          role="region"
          aria-label={`Code from ${name}`}
          aria-hidden={!isCode}
          tabIndex={isCode ? 0 : -1}
          dangerouslySetInnerHTML={{ __html: code }}
        />
        <span aria-hidden="true" className="reveal-edge" />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 text-base">
        <button type="button" onClick={() => setView(isCode ? "app" : "code")} className="text-link cursor-pointer py-1.5">
          {isCode ? "Show the app" : "Show the code"}
        </button>
        <span className="code-path">{path}</span>
      </div>
    </>
  );
}
