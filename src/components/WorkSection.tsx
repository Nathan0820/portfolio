import { job } from "@/data/work";
import { RequestGrid } from "./RequestGrid";

export function WorkSection() {
  return (
    <section id={job.id} className="on-dark bg-ink text-white">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <h2 className="section-heading">10.7 million requests, and 99.99% of them made it.</h2>
          <p className="max-w-[34rem] text-xl leading-normal">
            I&apos;m a software engineer intern at {job.company}. I load-tested a client&apos;s platform before it went
            live, with 300 to 500 people using it at once.
          </p>
        </div>
        <div className="mt-10 lg:mt-12">
          <RequestGrid />
        </div>
        <dl className="mt-14 grid gap-x-16 gap-y-9 md:grid-cols-2 lg:mt-16">
          {job.results.map((result) => (
            <div key={result.claim}>
              <dt className="text-2xl font-extrabold leading-tight tracking-tight">{result.claim}</dt>
              <dd className="mt-2 max-w-[34rem] text-dark-soft">{result.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-base text-dark-soft">
          <span className="font-bold text-white">
            {job.title}, {job.dates}.
          </span>{" "}
          {job.tags.join(", ")}
        </p>
      </div>
    </section>
  );
}
