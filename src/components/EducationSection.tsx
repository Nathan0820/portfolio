import Image from "next/image";
import { courses, degree, hallYears, roles } from "@/data/profile";
import { DegreePipeline } from "./DegreePipeline";

export function EducationSection() {
  return (
    <section id="education" className="wrap grid gap-16 py-16 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <h2 className="section-heading">Computer Science at NUS</h2>
        <div className="mt-7 flex items-center gap-4">
          <span className="shrink-0 rounded-md bg-white px-2.5 py-2">
            <Image src="/nus-logo.png" alt="" width={299} height={168} className="h-auto w-16" />
          </span>
          <p className="leading-snug">
            <span className="block font-bold">{degree.title}</span>
            <span className="text-ink-soft">{degree.school}</span>
          </p>
        </div>
        <DegreePipeline />
        <p className="mt-8 max-w-[36rem]">
          I specialise in artificial intelligence and machine learning, with coursework across algorithms, systems,
          networks and software engineering.
        </p>
        <h3 className="mt-9 text-2xl font-bold tracking-tight">Relevant coursework</h3>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
          {courses.map((course) => (
            <li key={course} className="border-b border-rule py-2.5">
              {course}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="section-heading">Life at Raffles Hall</h2>
        <p className="mt-7 max-w-[36rem]">
          Outside class I build things with my hall, from web tools to stage sets.
        </p>
        <div aria-hidden="true" className="role-row mt-8 pb-2 text-base font-bold text-ink-soft">
          <span />
          <span className="role-years">
            {hallYears.map((year) => (
              <span key={year}>{year.slice(2)}</span>
            ))}
          </span>
        </div>
        <div className="border-t border-rule">
          {roles.map((role, index) => (
            <details key={role.title} name="role" className="role border-b border-rule" open={index === 0}>
              <summary className="role-row py-4">
                <span className="text-xl font-bold leading-snug">
                  {role.title}
                  <span className="sr-only">, {role.years.join(" and ")}</span>
                </span>
                <span aria-hidden="true" className="role-years">
                  <span
                    className="role-run"
                    style={{
                      gridColumn: `${hallYears.indexOf(role.years[0]) + 1} / span ${role.years.length}`,
                    }}
                  />
                </span>
                <svg aria-hidden="true" viewBox="0 0 20 20" className="role-toggle size-5 shrink-0">
                  <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-[36rem] pb-5 pr-9 text-ink-soft">{role.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
