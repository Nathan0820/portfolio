import { courses, degree, hallYears, roles } from "@/data/profile";
import { StudentPass } from "./StudentPass";

/** The degree runs from August of its first year to May of its last. */
function degreeProgress() {
  const start = Date.UTC(degree.from, 7);
  const end = Date.UTC(degree.to, 4, 31);
  return Math.min(1, Math.max(0, (Date.now() - start) / (end - start)));
}

export function EducationSection() {
  return (
    <section id="education" className="wrap grid gap-16 py-16 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <h2 className="section-heading">Computer Science at NUS</h2>
        <StudentPass progress={degreeProgress()} />
        <p className="mt-8 max-w-[36rem]">
          I specialise in artificial intelligence and machine learning, with coursework across algorithms, systems,
          networks and software engineering.
        </p>
        <h3 className="mt-9 text-2xl font-extrabold tracking-tight">Relevant coursework</h3>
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
