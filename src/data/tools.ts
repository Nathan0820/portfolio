import { projects, type LineId, type Project } from "./projects";

/** Languages that are a line on the map count wherever that line stops. */
const lineOf: Record<string, LineId> = { Python: "python", Java: "java", SQL: "postgres" };

/** The projects that use a tool, newest first. */
export function projectsUsing(tool: string): Project[] {
  return projects.filter((project) => project.tags.includes(tool) || project.lines.includes(lineOf[tool]));
}
