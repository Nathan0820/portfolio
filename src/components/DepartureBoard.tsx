"use client";

import { useEffect, useRef, useState } from "react";
import { links } from "@/data/profile";

const CELLS = 12;
const DEFAULT = "Your team?";
const DRUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const toCells = (text: string) => Array.from(text.toUpperCase().padEnd(CELLS)).slice(0, CELLS);

/** One flap. It turns through a few letters before it lands on the one it should show. */
function Flap({ letter, delay, isAwake }: { letter: string; delay: number; isAwake: boolean }) {
  const [shown, setShown] = useState(letter);
  const [turn, setTurn] = useState(0);
  const landed = useRef<string | null>(null);

  useEffect(() => {
    if (!isAwake || landed.current === letter) return;
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isBlankToBlank = letter === " " && (landed.current ?? " ") === " ";
    let left = isStill || isBlankToBlank ? 0 : 5;
    let timer = 0;
    landed.current = null;
    const step = () => {
      if (left === 0) {
        landed.current = letter;
        setShown(letter);
        return;
      }
      left -= 1;
      setShown(left === 0 ? letter : DRUM[Math.floor(Math.random() * DRUM.length)]);
      setTurn((value) => value + 1);
      timer = window.setTimeout(step, 75);
    };
    timer = window.setTimeout(step, isStill ? 0 : delay);
    return () => window.clearTimeout(timer);
  }, [letter, delay, isAwake]);

  return (
    <span className="flap">
      <span key={turn} className={turn > 0 ? "flap-turn" : undefined}>
        {shown}
      </span>
    </span>
  );
}

/** The last stop: visitors can put their own team on the board. */
export function DepartureBoard() {
  const [team, setTeam] = useState("");
  const [isAwake, setIsAwake] = useState(false);
  const board = useRef<HTMLSpanElement>(null);
  const name = team.trim();

  useEffect(() => {
    if (!board.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsAwake(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(board.current);
    return () => observer.disconnect();
  }, []);

  const email = name ? `${links.email}?subject=${encodeURIComponent(`Next stop: ${name}`)}` : links.email;

  return (
    <>
      <h2 className="text-[clamp(3rem,1.6rem+6vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
        Next stop:
        <span className="sr-only"> {name || DEFAULT}</span>
        <span ref={board} aria-hidden="true" className="board">
          {toCells(name || DEFAULT).map((letter, index) => (
            <Flap key={index} letter={letter} delay={team ? 0 : index * 55} isAwake={isAwake} />
          ))}
        </span>
      </h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <label htmlFor="team" className="block text-xl font-bold">
            Put your team on the board
          </label>
          <input
            id="team"
            type="text"
            value={team}
            maxLength={CELLS}
            autoComplete="organization"
            placeholder="Team name"
            onChange={(event) => setTeam(event.target.value)}
            className="team-input"
          />
        </div>
        <div>
          <p className="max-w-[38rem] text-xl leading-normal">
            Send me a note and I&apos;ll get back to you. I&apos;m especially interested in AI products, frontend
            engineering and practical ML work.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href={email} className="button border-white bg-white text-ink hover:bg-ink hover:text-white">
              Email me
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-link py-2">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link py-2">
              GitHub
            </a>
            <a href={links.cv} download="nathanwongresume.pdf" className="text-link py-2">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
