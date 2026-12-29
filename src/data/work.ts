export const job = {
  id: "work",
  company: "The Software Practice",
  title: "Software engineer intern",
  since: "June 2026",
  tags: ["TypeScript", "React", "Next.js", "C#", ".NET", "Playwright", "JMeter", "Lighthouse"],
};

/** The regression suite: how many test files it has, and the share I wrote */
export const suite = { files: 531, mine: 0.57, coverage: 0.87 };

/** The load-test data generator: its commands now, how much it grew, and my share of the commits */
export const generator = { commands: 54, growth: 4, commits: 0.96 };

/** Problems found on the way to the client's sign-off */
export const issues = { total: 7, applicationBugs: 2 };

/** One line for each result, for the terminal */
export const highlights = [
  { skill: "Load testing", result: "10.7M requests, 99.99% successful" },
  { skill: "Frontend", result: "84% less layout shift, Lighthouse up 38%" },
  { skill: "Automation", result: "57% of a 531-file Playwright suite" },
  { skill: "Tooling", result: ".NET data generator, 4x the commands" },
  { skill: "Delivery", result: "3 of 3 acceptance tests passed" },
];
