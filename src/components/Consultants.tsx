const consultants = [
  {
    initials: "FJ",
    name: "Frenny Jowi",
    title: "Strategic Communications & Gender Lead",
    bio: "Award-winning journalist and communications strategist with 15+ years shaping narratives across Africa for the BBC, EU, UN, and Transparency International. Pioneered digital-first journalism and led landmark multi-county media programmes reaching millions of weekly viewers.",
    achievements: [
      "BBC Africa Producer & Podcast Lead, 2012–2025",
      "One World Media & WAN-IFRA Jury Member, 2023 & 2024",
      "Information is Beautiful Gold Award, Data4Change, 2022",
      "Founded Kenya Media Week; replicated in Uganda (UNESCO)",
      "Led the €2M Ms President programme, 5M weekly viewers across 47 counties",
    ],
    tags: ["BBC Africa", "Gender & Governance", "Digital Media", "Nairobi"],
  },
  {
    initials: "PB",
    name: "Peter Burdin",
    title: "International Media & Business Advisor",
    bio: "Senior international media executive with a career delivering results for the BBC across Africa and the world. Now a speaker, university lecturer on international journalism, and board trustee of Handicap International UK — creating jobs and opportunities for young people across both continents.",
    achievements: [
      "Senior BBC Executive, Africa & International",
      "University lecturer on international journalism & Africa",
      "Board Trustee, Handicap International UK",
      "Mentor to young entrepreneurs across Africa and the UK",
    ],
    tags: ["BBC Alumni", "Entrepreneurship", "International Journalism", "London & Africa"],
  },
  {
    initials: "CB",
    name: "Chris Bishop",
    title: "Veteran Journalist & Editorial Director",
    bio: "An award-winning journalist with over 36 years in the profession and more than two decades dedicated to the African story. Founding editor of Forbes Africa and Billionaire Tomorrow, former head of programming at CNBC Africa, and a former BBC business reporter. Interviewed heads of state across the continent.",
    achievements: [
      "Founding Editor, Forbes Africa (2011) & Billionaire Tomorrow",
      "Former Head of Programming, CNBC Africa",
      "Sanlam Award for Financial Journalism, 2011",
      "PICA Editor of the Year, 2013",
      "Author: Africa's Billionaires & The BEE Billionaires (Penguin)",
    ],
    tags: ["BBC Alumni", "Forbes Africa", "CNBC Africa", "Johannesburg"],
  },
];

export default function Consultants() {
  return (
    <section
      id="consultants"
      className="bg-parchment py-[clamp(5rem,10vw,9rem)]"
    >
      <div className="section-container">
        {/* Section label */}
        <div className="flex items-center gap-6 mb-16 md:mb-20 reveal">
          <span className="label-tag">02 — The Collective</span>
          <span className="h-px flex-1 bg-[#d6d1c9]" />
        </div>

        <div className="max-w-2xl mb-16 reveal delay-100">
          <h2 className="font-serif text-display-md text-ink leading-tight">
            Three practitioners.
            <br />
            One unified voice.
          </h2>
        </div>

        {/* Consultant profiles */}
        <div className="space-y-0 divide-y divide-[#d6d1c9] border-t border-b border-[#d6d1c9]">
          {consultants.map((person, index) => (
            <div
              key={person.name}
              className="grid md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-0 reveal delay-100 group"
            >
              {/* Left column: identity */}
              <div className="bg-parchment-dark md:bg-transparent border-b md:border-b-0 md:border-r border-[#d6d1c9] p-8 md:p-10 lg:p-12 flex flex-col justify-between">
                {/* Monogram */}
                <div className="mb-8">
                  <div className="w-16 h-16 border border-[#d6d1c9] flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-300">
                    <span className="font-serif text-xl text-stone group-hover:text-gold transition-colors duration-300">
                      {person.initials}
                    </span>
                  </div>
                  <h3 className="font-serif text-[1.6rem] text-ink leading-tight mb-1">
                    {person.name}
                  </h3>
                  <p className="font-sans text-sm text-stone font-light">
                    {person.title}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {person.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[0.6rem] tracking-widest uppercase text-stone border border-[#d6d1c9] px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right column: bio + achievements */}
              <div className="p-8 md:p-10 lg:p-12">
                <p className="font-sans text-base text-ink-light leading-relaxed font-light mb-8 max-w-[65ch]">
                  {person.bio}
                </p>

                <div>
                  <p className="label-tag mb-5">Selected Achievements</p>
                  <ul className="space-y-3">
                    {person.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-4">
                        <span className="mt-2 block w-4 h-px bg-gold flex-shrink-0" />
                        <span className="font-sans text-sm text-ink-light leading-relaxed font-light">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
