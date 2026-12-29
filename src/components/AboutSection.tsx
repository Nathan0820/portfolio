import Image from "next/image";
import { Toolbox } from "./Toolbox";

export function AboutSection() {
  return (
    <section id="about" className="overflow-x-clip bg-line-java">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center md:gap-14 lg:gap-20">
          <div className="carriage-window">
            <Image
              src="/profile.jpg"
              alt="Nathan Wong in a white jacket, smiling in front of a stone building"
              fill
              sizes="(min-width: 48rem) 45vw, 90vw"
              className="passing-view object-cover"
            />
          </div>
          <div>
            <h2 className="section-heading">I like turning experiments into things people use.</h2>
            <p className="mt-6 max-w-[36rem] text-xl leading-normal">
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
