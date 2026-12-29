import Image from "next/image";
import { courses, roles } from "@/data/profile";

export function EducationSection() {
  return (
    <section id="education" className="wrap grid gap-16 py-16 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <h2 className="section-heading">Computer Science at NUS</h2>
        <div className="mt-7 flex items-center gap-5">
          <Image src="/nus-logo.png" alt="" width={299} height={168} className="h-auto w-24" />
          <p className="leading-snug">
            <span className="block font-bold">Bachelor of Computing in Computer Science</span>
            <span className="text-ink-soft">National University of Singapore, 2024 to 2028</span>
          </p>
        </div>
        <p className="mt-7 max-w-[36rem]">
          I specialise in artificial intelligence and machine learning, with coursework across algorithms, systems,
          databases and software engineering.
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
        <div className="mt-6 border-t border-rule">
          {roles.map((role, index) => (
            <details key={role.title} className="role border-b border-rule" open={index === 0}>
              <summary className="flex items-center justify-between gap-4 py-4">
                <span>
                  <span className="block text-xl font-bold leading-snug">{role.title}</span>
                  <span className="text-base text-ink-soft">{role.years}</span>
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
