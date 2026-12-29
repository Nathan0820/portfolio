"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { links, toolbox } from "@/data/profile";
import { projects } from "@/data/projects";
import { highlights, job } from "@/data/work";

interface Entry {
  id: number;
  command: string;
  output: ReactNode;
}

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    className="text-link"
    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {children}
  </a>
);

const Row = ({ name, children }: { name: string; children: ReactNode }) => (
  <span className="grid grid-cols-[9rem_1fr] gap-x-3">
    <span className="text-line-java">{name}</span>
    <span>{children}</span>
  </span>
);

const commands: Record<string, { about: string; run: (argument: string) => ReactNode }> = {
  whoami: {
    about: "who I am",
    run: () => `Nathan Wong. Computer Science student at NUS, and ${job.title.toLowerCase()} at ${job.company}.`,
  },
  work: {
    about: "what I did in my internship",
    run: () => highlights.map(({ skill, result }) => <Row key={skill} name={skill}>{result}</Row>),
  },
  ls: {
    about: "list my projects",
    run: () => projects.map((project) => <Row key={project.id} name={project.kind}><Out href={`#${project.id}`}>{project.id}</Out></Row>),
  },
  open: {
    about: "go to a project, as in: open threadnest",
    run: (argument) => {
      const project = projects.find(({ id, title }) => [id, title.toLowerCase()].includes(argument));
      if (!project) return `open: no project called "${argument}". Type ls to see them all.`;
      document.getElementById(project.id)?.scrollIntoView();
      return `Opening ${project.title}`;
    },
  },
  skills: {
    about: "what I work with",
    run: () => toolbox.map((group) => <Row key={group.label} name={group.label.split(" ")[0]}>{group.items.join(", ")}</Row>),
  },
  cv: {
    about: "get my CV",
    run: () => <Out href={links.cv}>Open my CV (PDF)</Out>,
  },
  contact: {
    about: "how to reach me",
    run: () => (
      <span className="flex flex-wrap gap-x-6">
        <Out href={links.email}>Email</Out>
        <Out href={links.linkedin}>LinkedIn</Out>
        <Out href={links.github}>GitHub</Out>
      </span>
    ),
  },
};

const shortcuts = ["help", "whoami", "work", "ls", "skills", "cv", "sudo hire nathan"];

function run(input: string): ReactNode {
  const [name, ...rest] = input.toLowerCase().split(/\s+/);
  if (name === "help") {
    return [
      ...Object.entries(commands).map(([command, { about }]) => <Row key={command} name={command}>{about}</Row>),
      <Row key="clear" name="clear">empty the screen</Row>,
    ];
  }
  if (input.toLowerCase().startsWith("sudo hire")) {
    return (
      <>
        Permission granted. <Out href={`${links.email}?subject=${encodeURIComponent("sudo hire nathan")}`}>Send the offer</Out>
      </>
    );
  }
  return Object.hasOwn(commands, name)
    ? commands[name].run(rest.join(" "))
    : `${name}: command not found. Type help to see what works.`;
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  /** How many commands back the arrow keys have gone */
  const [back, setBack] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const count = useRef(0);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  const submit = (input: string) => {
    const command = input.trim();
    setValue("");
    setBack(0);
    if (!command) return;
    if (command.toLowerCase() === "clear") {
      setEntries([]);
      return;
    }
    count.current += 1;
    const entry = { id: count.current, command, output: run(command) };
    setEntries((before) => [...before, entry]);
  };

  const recall = (event: KeyboardEvent<HTMLInputElement>) => {
    const step = { ArrowUp: 1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.min(entries.length, Math.max(0, back + step));
    setBack(next);
    setValue(next === 0 ? "" : entries[entries.length - next].command);
  };

  return (
    <div className="terminal">
      <div ref={screen} role="log" aria-label="Terminal output" tabIndex={0} className="terminal-screen">
        <p>Type a command, or pick one below.</p>
        {entries.map((entry) => (
          <div key={entry.id} className="mt-3">
            <p>
              <span className="text-line-python">$ </span>
              {entry.command}
            </p>
            <div className="text-ink-soft">{entry.output}</div>
          </div>
        ))}
      </div>
      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          submit(value);
        }}
        className="terminal-line"
      >
        <label htmlFor="command" className="text-line-python">
          $<span className="sr-only"> Command</span>
        </label>
        <input
          id="command"
          type="text"
          value={value}
          placeholder="help"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={recall}
        />
      </form>
      <div role="group" aria-label="Run a command" className="flex flex-wrap gap-2 px-4 pb-4 sm:px-5 sm:pb-5">
        {shortcuts.map((command) => (
          <button key={command} type="button" onClick={() => submit(command)} className="terminal-key">
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
