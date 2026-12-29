import type { CSSProperties } from "react";
import { lines, projects, type LineId } from "@/data/projects";

/*
 * The map from the top of the page as a git graph. Each technology is a branch on its own track, and it
 * merges into the JavaScript trunk at a project that uses both. Positions are in rail units, which
 * globals.css scales for phones.
 */
const RAIL_WIDTH = 126;
const TRUNK = 48;
const tracks: Record<LineId, number> = { postgres: 14, javascript: TRUNK, python: 84, java: 112 };

/** The first commit, below the oldest project. Every branch starts there. */
export const FIRST_COMMIT = projects.length;

const linesAt = (commit: number): LineId[] =>
  commit === FIRST_COMMIT ? lines.map((line) => line.id) : projects[commit].lines;

/** A branch is on the graph from its newest project down to the first commit. */
const runsAt = (id: LineId, commit: number) =>
  projects.findIndex((project) => project.lines.includes(id)) <= commit;

const at = (x: number) => ({ "--x": x }) as CSSProperties;

export function GitGraph({ commit }: { commit: number }) {
  const served = linesAt(commit);
  const isMerge = served.length > 1;
  const isFirst = commit === FIRST_COMMIT;
  const running = lines.filter((line) => runsAt(line.id, commit));
  const merging = running.filter((line) => isMerge && served.includes(line.id) && line.id !== "javascript");
  const node = isMerge ? TRUNK : tracks[served[0]];
  const color = lines.find((line) => line.id === served[0])?.color;

  return (
    <div aria-hidden="true">
      {running.map((line) => {
        const startsHere = !runsAt(line.id, commit - 1);
        const shape = merging.includes(line)
          ? isFirst
            ? "hidden"
            : "track-after-merge"
          : isFirst
            ? "track-end"
            : startsHere
              ? "track-start"
              : "";
        return (
          <span key={line.id} className={`track ${shape}`} style={{ ...at(tracks[line.id]), background: line.color }} />
        );
      })}
      {isMerge && (
        <svg viewBox={`0 0 ${RAIL_WIDTH} 100`} preserveAspectRatio="none" className="track-merge">
          {merging.map((line) => {
            const x = tracks[line.id];
            const into = runsAt(line.id, commit - 1) ? `M${x} -1 C${x} 30 ${TRUNK} 20 ${TRUNK} 50` : `M${TRUNK} 50`;
            const out = isFirst ? "" : `C${TRUNK} 80 ${x} 70 ${x} 101`;
            return <path key={line.id} d={`${into} ${out}`} stroke={line.color} />;
          })}
        </svg>
      )}
      <span
        className="commit-node"
        style={{ ...at(node), "--node": isMerge ? "var(--color-ink)" : color } as CSSProperties}
      />
    </div>
  );
}
