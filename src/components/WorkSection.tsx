import type { ReactNode } from "react";
import { generator, issues, job, suite } from "@/data/work";
import { LayoutShift } from "./LayoutShift";
import { LoadTest } from "./LoadTest";
import { Tools } from "./Tools";

const GREEN = "var(--color-line-python)";
const RED = "var(--color-line-javascript)";
const GREY = "#4b576b";

interface Group {
  name: string;
  count: number;
  color: string;
}

/** One square for each thing counted, filled column by column so that the groups read from left to right. */
function Count({ groups, columns, label }: { groups: Group[]; columns: number; label: string }) {
  const cells = groups.flatMap(({ count, color }) => Array<string>(count).fill(color));
  const rows = Math.ceil(cells.length / columns);
  return (
    <>
      <svg viewBox={`0 0 ${columns} ${rows}`} role="img" aria-label={label} className="count-in block w-full">
        {cells.map((color, index) => (
          <rect
            key={index}
            x={Math.floor(index / rows) + 0.1}
            y={(index % rows) + 0.1}
            width="0.8"
            height="0.8"
            rx="0.12"
            fill={color}
          />
        ))}
      </svg>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base">
        {groups.map(({ name, color }) => (
          <li key={name} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-[3px]" style={{ background: color }} />
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}

function Meter({ name, share }: { name: string; share: number }) {
  const percent = `${Math.round(share * 100)}%`;
  return (
    <div className="mt-6">
      <p className="flex justify-between gap-4 text-base">
        <span>{name}</span>
        <span className="font-bold">{percent}</span>
      </p>
      <span aria-hidden="true" className="meter mt-1.5">
        <span className="count-in" style={{ width: percent, background: GREEN }} />
      </span>
    </div>
  );
}

function Result({ claim, tools, children }: { claim: ReactNode; tools: string[]; children: ReactNode }) {
  return (
    <div>
      <h3 className="work-claim">{claim}</h3>
      <div className="mt-4 max-w-[34rem] space-y-3 text-ink-soft">{children}</div>
      <Tools names={tools} />
    </div>
  );
}

const share = (value: number) => `${Math.round(value * 100)}%`;

const testsByMe = Math.round(suite.files * suite.mine);
const commandsAtStart = Math.floor(generator.commands / generator.growth);

export function WorkSection() {
  return (
    <section id={job.id} className="border-y border-rule bg-panel">
      <div className="wrap py-16 lg:py-24">
        <h2 className="section-heading max-w-[46rem]">My internship: getting software ready for launch</h2>
        <p className="mt-6 max-w-[46rem] text-xl leading-normal text-ink-soft">
          I&apos;ve been a software engineer intern at{" "}
          <strong className="font-semibold text-ink">{job.company}</strong> in Singapore since {job.since}. I test, debug
          and speed up production software, and I build the tools that make that possible.
        </p>
        <p className="mt-4 font-code text-[0.9375rem] text-ink-soft">{job.tags.join(", ")}</p>

        <div className="work-row">
          <LoadTest />
        </div>

        <article className="work-row grid gap-9 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-16">
          <Result claim="84% less layout shift on the dashboard" tools={["React", "Lighthouse"]}>
            <p>
              Parts of the page jumped as it loaded. I traced it to one shared React component and fixed it there, which
              also raised the Lighthouse Performance score by 38%.
            </p>
            <p>I then built Lighthouse checks to catch it if the page slows down again.</p>
          </Result>
          <LayoutShift />
        </article>

        <article className="work-row grid gap-9 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-16">
          <Result 
            claim={
              <>
                I wrote {share(suite.mine)} of a <span className="whitespace-nowrap">{suite.files}-file</span> test suite
              </>
            }
            tools={["Playwright"]}
          >
            <p>
              These browser tests run the product the way a person would, and they raised the share of Jira test cases
              covered to {share(suite.coverage)}.
            </p>
            <p>I also steadied a suite of 340 tests until every one passed, and made it run 11% faster.</p>
          </Result>
          <div>
            <Count
              columns={59}
              label={`${suite.files} test files, ${share(suite.mine)} of them written by me`}
              groups={[
                { name: "Test files I wrote", count: testsByMe, color: GREEN },
                { name: "Written by the team", count: suite.files - testsByMe, color: GREY },
              ]}
            />
            <Meter name="Jira test cases covered" share={suite.coverage} />
          </div>
        </article>

        <div className="work-row grid gap-14 lg:grid-cols-2 lg:gap-16">
          <article className="flex flex-col">
            <Result claim="Led a test data tool and quadrupled its commands" tools={["C#", ".NET"]}>
              <p>
                It creates the data for load tests across 3 portals. It now has {generator.commands} commands, and I wrote{" "}
                {share(generator.commits)} of the commits.
              </p>
              <p>I also built services that set up data for more than 20 test scenarios, backed by C# unit tests.</p>
            </Result>
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <Count
                columns={18}
                label={`From about ${commandsAtStart} commands to ${generator.commands}`}
                groups={[
                  { name: "Commands at the start", count: commandsAtStart, color: GREY },
                  { name: "Added since", count: generator.commands - commandsAtStart, color: GREEN },
                ]}
              />
            </div>
          </article>

          <article className="flex flex-col">
            <Result claim="All 3 acceptance tests passed, and the client signed off" tools={["Debugging", "Client delivery"]}>
              <p>
                I found the cause of {issues.total} issues that stood in the way, including {issues.applicationBugs} bugs
                in the application itself.
              </p>
            </Result>
            <div className="mt-7">
              <Count
                columns={18}
                label={`${issues.total} issues, ${issues.applicationBugs} of them application bugs`}
                groups={[
                  { name: "Application bugs", count: issues.applicationBugs, color: RED },
                  { name: "Other issues", count: issues.total - issues.applicationBugs, color: GREY },
                ]}
              />
            </div>
            <ol className="mt-8 grid grid-cols-2 gap-y-6 min-[380px]:grid-cols-4 lg:mt-auto lg:pt-8">
              {["Test 1", "Test 2", "Test 3", "Sign-off"].map((name, index) => (
                <li key={name} className="stage is-passed">
                  <span aria-hidden="true" className="stage-mark">
                    <svg viewBox="0 0 20 20" className="size-5">
                      <path d="M4 10.5 L8.5 15 L16 6" fill="none" stroke="currentColor" strokeWidth="3" />
                    </svg>
                  </span>
                  <span className="mt-3 block font-bold leading-tight">{name}</span>
                  <span className="block text-base leading-snug text-ink-soft">{index < 3 ? "Passed" : "Client"}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
