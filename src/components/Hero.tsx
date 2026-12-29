import { links } from "@/data/profile";
import { MetroMap } from "./MetroMap";

export function Hero() {
  return (
    <section className="wrap pb-16 pt-10 lg:pt-14">
      <div className="grid gap-7 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <h1 className="text-[clamp(2.5rem,1.7rem+3.4vw,4.25rem)] font-extrabold leading-none tracking-[-0.03em]">
          I&apos;m Nathan. I build web apps, ML models and the odd arcade game.
        </h1>
        <div>
          <p className="max-w-[34rem] text-xl leading-normal text-ink-soft">
            I study Computer Science at NUS in Singapore and work as a software engineer intern. I&apos;m open to new
            internships.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="button button-solid">
              See my projects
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
