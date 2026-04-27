"use client";

import { useState } from "react";

const officeLocations = [
  { city: "Nairobi", country: "Kenya" },
  { city: "London", country: "United Kingdom" },
  { city: "Johannesburg", country: "South Africa" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, connect to a form handler / email service
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-parchment py-[clamp(5rem,10vw,9rem)]">
      <div className="section-container">
        {/* Section label */}
        <div className="flex items-center gap-6 mb-16 md:mb-20 reveal">
          <span className="label-tag">04 — Contact</span>
          <span className="h-px flex-1 bg-[#d6d1c9]" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Copy + info */}
          <div className="reveal delay-100">
            <h2 className="font-serif text-display-md text-ink leading-tight mb-8">
              Let&apos;s work together.
            </h2>
            <p className="font-sans text-base text-ink-light leading-relaxed font-light mb-12 max-w-[48ch]">
              Whether you are an institution seeking strategic counsel, a
              broadcaster commissioning editorial expertise, or a donor looking
              for trusted implementation partners — we would like to hear from
              you.
            </p>

            {/* Contact details */}
            <div className="space-y-6 mb-12">
              <div>
                <p className="label-tag mb-2">Email</p>
                <a
                  href="mailto:Priscajowi@gmail.com"
                  className="font-sans text-base text-ink editorial-link hover:text-gold transition-colors duration-200"
                >
                  Priscajowi@gmail.com
                </a>
              </div>
              <div>
                <p className="label-tag mb-2">Phone</p>
                <a
                  href="tel:+254705892189"
                  className="font-sans text-base text-ink editorial-link hover:text-gold transition-colors duration-200"
                >
                  +254 705 892 189
                </a>
              </div>
              <div>
                <p className="label-tag mb-3">Offices</p>
                <div className="space-y-1">
                  {officeLocations.map((loc) => (
                    <p key={loc.city} className="font-sans text-sm text-stone">
                      {loc.city},{" "}
                      <span className="text-ink-light">{loc.country}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal delay-200">
            {submitted ? (
              <div className="border border-[#d6d1c9] p-12 flex flex-col items-start justify-center min-h-[400px]">
                <span className="font-serif text-gold text-4xl mb-4">✓</span>
                <h3 className="font-serif text-2xl text-ink mb-3">
                  Enquiry received.
                </h3>
                <p className="font-sans text-sm text-stone font-light">
                  We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-0">
                {/* Name */}
                <div className="border-b border-[#d6d1c9] pb-0">
                  <label className="block label-tag mb-3 pt-6">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-transparent font-sans text-base text-ink placeholder-stone/50 pb-5 outline-none focus:border-b focus:border-ink transition-colors duration-200"
                  />
                </div>

                {/* Organisation */}
                <div className="border-b border-[#d6d1c9] pb-0">
                  <label className="block label-tag mb-3 pt-6">
                    Organisation
                  </label>
                  <input
                    type="text"
                    name="organisation"
                    value={form.organisation}
                    onChange={handleChange}
                    placeholder="Where you work"
                    className="w-full bg-transparent font-sans text-base text-ink placeholder-stone/50 pb-5 outline-none"
                  />
                </div>

                {/* Email */}
                <div className="border-b border-[#d6d1c9] pb-0">
                  <label className="block label-tag mb-3 pt-6">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-transparent font-sans text-base text-ink placeholder-stone/50 pb-5 outline-none"
                  />
                </div>

                {/* Message */}
                <div className="border-b border-[#d6d1c9] pb-0">
                  <label className="block label-tag mb-3 pt-6">
                    How Can We Help?
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or enquiry…"
                    className="w-full bg-transparent font-sans text-base text-ink placeholder-stone/50 pb-5 outline-none resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="pt-8">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 bg-ink text-cream px-8 py-4 hover:bg-gold transition-colors duration-300"
                  >
                    <span className="label-tag text-current">
                      Send Enquiry
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
