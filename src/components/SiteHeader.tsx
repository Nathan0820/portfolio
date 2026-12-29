const navLinks = [
  { href: "#work", label: "Work", className: "max-[379px]:hidden" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About", className: "max-sm:hidden" },
  { href: "#education", label: "Education", className: "max-sm:hidden" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#main" className="whitespace-nowrap text-xl font-extrabold tracking-tight">
          Nathan Wong
        </a>
        <nav aria-label="Main" className="-mr-3 flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 py-2.5 text-base font-semibold decoration-2 underline-offset-8 hover:underline sm:text-lg ${link.className ?? ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
