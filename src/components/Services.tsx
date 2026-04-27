const services = [
  {
    num: "i",
    name: "Strategic Media Consulting",
    description:
      "Continent-wide communication strategy, narrative shaping, and media positioning at senior policy level.",
  },
  {
    num: "ii",
    name: "Journalism Training",
    description:
      "Editorial capacity building, mobile journalism, digital-first reporting, and ethics curricula for journalists and communicators.",
  },
  {
    num: "iii",
    name: "Gender & Governance Programmes",
    description:
      "Designing and leading gender-leadership media initiatives with measurable visibility outcomes for women in public life.",
  },
  {
    num: "iv",
    name: "Donor Engagement & Fundraising",
    description:
      "Mobilising funding from EU, UN, DFID and international foundations; managing multi-million-euro programme portfolios.",
  },
  {
    num: "v",
    name: "Business & Financial Journalism",
    description:
      "Editorial leadership and content strategy for business media across print, broadcast, and digital platforms in Africa.",
  },
  {
    num: "vi",
    name: "Events & Conference Leadership",
    description:
      "Curating, hosting and facilitating high-level journalism summits, media weeks, and cross-continental dialogues.",
  },
  {
    num: "vii",
    name: "Content & Editorial Production",
    description:
      "Podcast production, documentary editorial, investigative features, and data storytelling for global audiences.",
  },
  {
    num: "viii",
    name: "Mentorship & Youth Development",
    description:
      "Creating pathways for young journalists and entrepreneurs across Africa and the United Kingdom.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-ink text-cream py-[clamp(5rem,10vw,9rem)]"
    >
      <div className="section-container">
        {/* Section label */}
        <div className="flex items-center gap-6 mb-16 md:mb-20 reveal">
          <span className="label-tag text-stone">03 — What We Do</span>
          <span className="h-px flex-1 bg-stone/30" />
        </div>

        {/* Intro */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-16 md:mb-24">
          <div className="reveal delay-100">
            <h2 className="font-serif text-display-md text-cream leading-tight">
              Expertise across the full communications spectrum.
            </h2>
          </div>
          <div className="flex items-end reveal delay-200">
            <p className="font-sans text-base text-stone-light leading-relaxed font-light max-w-[52ch]">
              From editorial strategy and newsroom training to donor relations
              and high-level advocacy — integrated counsel for institutions that
              operate at scale.
            </p>
          </div>
        </div>

        {/* Services list */}
        <div className="divide-y divide-stone/20 border-t border-stone/20">
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`grid md:grid-cols-[80px_1fr_1fr] gap-6 md:gap-10 py-7 md:py-8 group hover:bg-ink-light/50 transition-colors duration-300 px-0 reveal delay-${Math.min((i + 1) * 50, 400)}`}
            >
              {/* Roman numeral */}
              <div className="hidden md:flex items-start pt-1">
                <span className="font-serif text-stone/50 text-lg italic">
                  {service.num}.
                </span>
              </div>

              {/* Service name */}
              <div className="flex items-start gap-4 md:gap-0">
                <span className="md:hidden font-serif text-stone/50 text-lg italic w-8 flex-shrink-0 pt-0.5">
                  {service.num}.
                </span>
                <h3 className="font-serif text-[1.25rem] md:text-[1.4rem] text-cream leading-tight group-hover:text-gold transition-colors duration-300">
                  {service.name}
                </h3>
              </div>

              {/* Description */}
              <p className="font-sans text-sm text-stone-light leading-relaxed font-light pl-8 md:pl-0">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
