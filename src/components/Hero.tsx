export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-ink text-cream"
    >
      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Top rule + establishment note */}
      <div className="section-container pt-24 md:pt-32">
        <div className="flex items-center gap-6 mb-0">
          <span className="label-tag text-stone-light opacity-70">
            Est. 2024
          </span>
          <span className="h-px flex-1 bg-stone opacity-30" />
          <span className="label-tag text-stone-light opacity-70">
            Nairobi · London · Johannesburg
          </span>
        </div>
      </div>

      {/* Main headline */}
      <div className="section-container flex-1 flex flex-col justify-center py-16 md:py-0">
        <div className="max-w-5xl">
          <h1 className="font-serif text-display-xl text-cream leading-[0.93] mb-10 text-balance">
            Where{" "}
            <em className="text-gold not-italic font-serif">Africa&apos;s</em>
            <br />
            story leads
            <br />
            the world.
          </h1>

          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <p className="font-sans text-base md:text-lg text-stone-light leading-relaxed font-light max-w-[52ch]">
              A consortium of three award-winning media strategists with over
              four decades of combined experience shaping narratives across
              continents — for governments, NGOs, broadcasters, and global
              institutions.
            </p>
            <div className="flex items-end">
              <a
                href="#about"
                className="group inline-flex items-center gap-4 border border-stone/40 px-8 py-4 text-cream hover:bg-cream hover:text-ink transition-all duration-300"
              >
                <span className="label-tag text-current">
                  Meet the Collective
                </span>
                <span className="text-gold group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative grid */}
      <div className="section-container pb-10 md:pb-14">
        <div className="grid grid-cols-10 gap-1 opacity-10">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="h-2 bg-stone-light" />
          ))}
        </div>
      </div>
    </section>
  );
}
