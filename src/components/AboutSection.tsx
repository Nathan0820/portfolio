import Image from "next/image";
import { toolbox } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="bg-line-java">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[0.8fr_1fr] md:gap-14 lg:gap-20 lg:py-24">
        <div className="relative aspect-[4/5] max-h-[44rem] w-full overflow-hidden rounded-lg">
          <Image
            src="/profile.jpg"
            alt="Nathan Wong in a white jacket, smiling in front of a stone building"
            fill
            sizes="(min-width: 48rem) 40vw, 90vw"
            className="origin-[55%_20%] scale-[1.18] object-cover"
          />
        </div>
        <div className="md:self-center">
          <h2 className="section-heading">I like turning experiments into things people use.</h2>
          <p className="mt-6 max-w-[36rem] text-xl leading-normal">
            I&apos;m a Computer Science student at NUS, interested in machine learning, deep learning, NLP and software
            engineering.
          </p>
          <dl className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {toolbox.map((group) => (
              <div key={group.label}>
                <dt className="text-xl font-extrabold">{group.label}</dt>
                <dd className="mt-1">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
