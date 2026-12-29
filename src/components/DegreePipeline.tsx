import type { CSSProperties } from "react";
import { degree } from "@/data/profile";

const DAY = 24 * 60 * 60 * 1000;

interface Stage {
  name: string;
  years: string;
  /** From 0, not started, to 1, finished */
  done: number;
}

/** Each year of the degree starts in August, and the last one ends in May. */
function stagesOn(now: number): Stage[] {
  return Array.from({ length: degree.to - degree.from }, (_, index) => {
    const year = degree.from + index;
    const start = Date.UTC(year, 7);
    const end = year + 1 === degree.to ? Date.UTC(year + 1, 4, 31) : Date.UTC(year + 1, 7) - DAY;
    return {
      name: `Year ${index + 1}`,
      years: `${year}/${String(year + 1).slice(2)}`,
      done: Math.min(1, Math.max(0, (now - start) / (end - start))),
    };
  });
}

const statusOf = ({ done }: Stage) => (done === 1 ? "Passed" : done > 0 ? "Running" : "Queued");

/** The degree as a build pipeline. The page is rebuilt daily, which keeps it up to date. */
export function DegreePipeline() {
  const stages = stagesOn(Date.now());
  const total = Math.round((stages.reduce((sum, stage) => sum + stage.done, 0) / stages.length) * 100);

  return (
    <div className="pipeline">
      <ol className="grid grid-cols-2 gap-y-6 min-[380px]:grid-cols-4">
        {stages.map((stage) => (
          <li key={stage.name} className={`stage is-${statusOf(stage).toLowerCase()}`}>
            <span aria-hidden="true" className="stage-mark" style={{ "--done": stage.done } as CSSProperties}>
              {stage.done === 1 && (
                <svg viewBox="0 0 20 20" className="size-5">
                  <path d="M4 10.5 L8.5 15 L16 6" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              )}
            </span>
            <span className="mt-3 block font-bold leading-tight">{stage.name}</span>
            <span className="block text-base leading-snug text-ink-soft">{stage.years}</span>
            <span className="block text-base leading-snug text-ink-soft">{statusOf(stage)}</span>
          </li>
        ))}
      </ol>
      <p className="mt-5 border-t border-rule pt-4">
        <span className="font-bold">{total}% built.</span>{" "}
        <span className="text-ink-soft">Ships in May {degree.to}.</span>
      </p>
    </div>
  );
}
