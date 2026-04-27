const navLinks = [
  { label: "About", href: "#about" },
  { label: "The Collective", href: "#consultants" },
  { label: "What We Do", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream border-t border-stone/20">
      <div className="section-container py-14 md:py-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-14">
          {/* Wordmark + tagline */}
          <div>
            <p className="font-serif text-[1.1rem] text-cream mb-3">
              Africa Media Collective
            </p>
            <p className="font-sans text-sm text-stone font-light max-w-[32ch] leading-relaxed">
              Shaping how Africa is seen, heard, and understood.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="label-tag text-stone mb-5">Navigation</p>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block font-sans text-sm text-stone-light hover:text-cream transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Presence */}
          <div>
            <p className="label-tag text-stone mb-5">Based In</p>
            <div className="space-y-2">
              <p className="font-sans text-sm text-stone-light">
                Nairobi, Kenya
              </p>
              <p className="font-sans text-sm text-stone-light">
                London, United Kingdom
              </p>
              <p className="font-sans text-sm text-stone-light">
                Johannesburg, South Africa
              </p>
            </div>
            <div className="mt-6">
              <p className="label-tag text-stone mb-2">Connect</p>
              <a
                href="https://linkedin.com/in/frennyjowi-3601a427"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-stone-light hover:text-gold transition-colors duration-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone/20 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-mono text-[0.65rem] tracking-widest text-stone/60 uppercase">
            © 2026 Africa Media Collective
          </p>
          <p className="font-mono text-[0.65rem] tracking-widest text-stone/60 uppercase">
            Nairobi · London · Johannesburg
          </p>
        </div>
      </div>
    </footer>
  );
}
