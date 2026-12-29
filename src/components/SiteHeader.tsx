const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About", className: "max-sm:hidden" },
  { href: "#education", label: "Education", className: "max-sm:hidden" },
  { href: "#contact", label: "Contact", className: "max-[379px]:hidden" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-base-dark">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#main" className="whitespace-nowrap font-code text-[1.0625rem] font-bold tracking-[-0.05em]">
          Nathan Wong
        </a>
        <nav aria-label="Main" className="-mr-3 flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 py-2.5 text-base font-medium decoration-2 underline-offset-8 hover:underline sm:text-lg ${link.className ?? ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
