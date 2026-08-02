const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-sm border-b border-line">
      <nav className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-ink focus-ring">
          Devansh<span className="text-teal">.</span>Abhani
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-ink/80">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-teal transition-colors focus-ring">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="focus-ring hidden sm:inline-flex items-center rounded-md bg-rust hover:bg-rust-dark text-white text-sm font-medium px-4 py-2 transition-colors"
        >
          Let's talk
        </a>
      </nav>
    </header>
  );
}
