import { Portrait } from "./Portrait";
import { Toolbox } from "./Toolbox";

export function AboutSection() {
  return (
    <section id="about" className="border-y border-rule bg-panel">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-10 md:grid-cols-[0.85fr_1fr] md:items-center md:gap-14 lg:gap-20">
          <Portrait />
          <div>
            <h2 className="section-heading">I like turning experiments into things people use.</h2>
            <p className="mt-6 max-w-[36rem] text-xl leading-normal text-ink-soft">
              I&apos;m a Computer Science student at NUS, interested in machine learning, deep learning, NLP and
              software engineering. I speak English, Mandarin, Malay and Cantonese.
            </p>
          </div>
        </div>
        <Toolbox />
      </div>
    </section>
  );
}
