const stats = [
  { value: "40+", label: "Years Combined" },
  { value: "30+", label: "Countries Reached" },
  { value: "€3M+", label: "Donor Programmes" },
  { value: "BBC", label: "Alumni · All Three" },
];

const capabilities = [
  {
    name: "Narrative Strategy",
    description:
      "Defining what story an organisation tells — and ensuring the world hears it with precision.",
  },
  {
    name: "Capacity Building",
    description:
      "Training journalists, communicators, and institutional leaders to own their voice in a digital-first landscape.",
  },
  {
    name: "Gender & Governance",
    description:
      "Amplifying underrepresented voices at the intersection of media, policy, and power.",
  },
  {
    name: "Global Partnerships",
    description:
      "Deep networks across the BBC, EU, UN, One World Media, and leading African institutions.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-cream py-[clamp(5rem,10vw,9rem)]">
      <div className="section-container">
        {/* Section label */}
        <div className="flex items-center gap-6 mb-16 md:mb-20 reveal">
          <span className="label-tag">01 — About</span>
          <span className="h-px flex-1 bg-[#d6d1c9]" />
        </div>

        {/* Pull quote */}
        <div className="max-w-4xl mb-16 md:mb-24 reveal delay-100">
          <blockquote className="font-serif text-display-md text-ink-light leading-tight italic text-balance">
            "The continent does not need a megaphone. It needs precision,
            credibility, and the relationships to put the right story in the
            right room."
          </blockquote>
        </div>

        {/* Two column: text + stats */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-20 md:mb-28">
          <div className="reveal delay-200">
            <h2 className="font-serif text-display-md text-ink mb-8 leading-tight">
              A collective built for consequential communication.
            </h2>
            <p className="font-sans text-base text-ink-light leading-relaxed font-light mb-5">
              The Africa Media Collective brings together three senior
              practitioners who have each shaped how Africa is seen, heard, and
              understood — at the BBC, across international development
              corridors, and in the newsrooms that set global agendas.
            </p>
            <p className="font-sans text-base text-ink-light leading-relaxed font-light">
              We work with institutions and leaders who require more than press
              releases. We build strategies, train teams, broker partnerships,
              and construct the narratives that shift perception.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-px bg-[#d6d1c9] border border-[#d6d1c9] reveal delay-300">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="bg-cream p-8 md:p-10 flex flex-col justify-between"
              >
                <span className="font-serif text-[2.5rem] md:text-[3rem] leading-none text-ink font-light">
                  {stat.value}
                </span>
                <span className="label-tag mt-4">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="reveal delay-200">
          <p className="label-tag mb-10">Core Capabilities</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#d6d1c9] border border-[#d6d1c9]">
            {capabilities.map((cap, i) => (
              <div
                key={cap.name}
                className="bg-cream p-8 group hover:bg-parchment transition-colors duration-300"
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className="font-mono text-label text-stone mt-1">
                    0{i + 1}
                  </span>
                  <h3 className="font-serif text-[1.3rem] text-ink leading-tight">
                    {cap.name}
                  </h3>
                </div>
                <p className="font-sans text-sm text-stone leading-relaxed pl-7">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
