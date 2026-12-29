import { DepartureBoard } from "./DepartureBoard";

export function ContactSection() {
  return (
    <section id="contact" className="on-red bg-line-javascript text-white">
      <div className="wrap pb-8 pt-16 lg:pt-24">
        <DepartureBoard />
        <footer className="mt-20 text-base lg:mt-24">
          © {new Date().getFullYear()} Nathan Wong. Built with Next.js and Tailwind CSS.
        </footer>
      </div>
    </section>
  );
}
