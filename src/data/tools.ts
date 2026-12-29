import { projects, type LineId } from "./projects";
import { job } from "./work";

/** Languages that are a line on the map count wherever that line stops. */
const lineOf: Record<string, LineId> = { Python: "python", Java: "java", SQL: "postgres" };

export interface Place {
  id: string;
  title: string;
}

/** Where a tool was used: the job first, then the projects, newest first. */
export function placesUsing(tool: string): Place[] {
  return [
    ...(job.tags.includes(tool) ? [{ id: job.id, title: job.company }] : []),
    ...projects.filter((project) => project.tags.includes(tool) || project.lines.includes(lineOf[tool])),
  ];
}
