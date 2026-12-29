import { links } from "@/data/profile";
import { Terminal } from "./Terminal";

export function ContactSection() {
  return (
    <section id="contact" className="on-green bg-line-python text-base-dark">
      <div className="wrap pb-8 pt-16 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-code text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] font-bold leading-[1.12] tracking-[-0.05em]">
              Say hello, world.
            </h2>
            <p className="mt-6 max-w-[34rem] text-xl leading-normal">
              Send me a note and I&apos;ll get back to you. I&apos;m especially interested in AI products, frontend
              engineering and practical ML work.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={links.email} className="button button-dark">
                Email me
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-link py-2">
                LinkedIn
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link py-2">
                GitHub
              </a>
              <a href={links.cv} download="nathanwongresume.pdf" className="text-link py-2">
                Download CV
              </a>
            </div>
          </div>
          <Terminal />
        </div>
        <footer className="mt-16 text-base lg:mt-20">
          © {new Date().getFullYear()} Nathan Wong. Built with Next.js and Tailwind CSS.
        </footer>
      </div>
    </section>
  );
}
