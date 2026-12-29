import { links } from "@/data/profile";
import { MetroMap } from "./MetroMap";

export function Hero() {
  return (
    <section className="wrap pb-16 pt-10 lg:pt-14">
      <div className="grid gap-7 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <h1 className="font-code text-[clamp(1.9rem,1.2rem+2.9vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.055em]">
          I&apos;m Nathan. I&nbsp;build web apps, ML models and the odd arcade game.
        </h1>
        <div>
          <p className="max-w-[34rem] text-xl leading-normal text-ink-soft">
            I&apos;m a software engineer intern at{" "}
            <a href="#work" className="text-link text-ink">
              The Software Practice
            </a>{" "}
            and study Computer Science at NUS. I&apos;m open to new internships.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="button button-solid">
              See my work
            </a>
            <a href={links.cv} download="nathanwongresume.pdf" className="button button-outline">
              Download CV
            </a>
          </div>
        </div>
      </div>
      <MetroMap />
    </section>
  );
}
