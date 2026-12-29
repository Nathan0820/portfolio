import { links } from "@/data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="on-red bg-line-javascript text-white">
      <div className="wrap pb-8 pt-20 lg:pt-32">
        <h2 className="text-[clamp(3rem,1.6rem+6vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
          Next stop: your team?
        </h2>
        <p className="mt-7 max-w-[38rem] text-xl leading-normal">
          Send me a note and I&apos;ll get back to you. I&apos;m especially interested in AI products, frontend
          engineering and practical ML work.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={links.email} className="button border-white bg-white text-ink hover:bg-ink hover:text-white">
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
        <footer className="mt-24 text-base lg:mt-32">
          © {new Date().getFullYear()} Nathan Wong. Built with Next.js and Tailwind CSS.
        </footer>
      </div>
    </section>
  );
}
