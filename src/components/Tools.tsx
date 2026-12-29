/** The tools behind a result */
export function Tools({ names }: { names: string[] }) {
  return <p className="mt-3 font-code text-[0.875rem] text-line-python">{names.join(", ")}</p>;
}
