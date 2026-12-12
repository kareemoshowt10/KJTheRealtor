"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";

const zips = [
  {
    num: "01",
    code: "91311 · Chatsworth",
    title: "Where I'm from",
    body: "Price history, horse zoning honesty, and what I'd tell a friend buying here today.",
    href: "/91311",
  },
  {
    num: "02",
    code: "93063 · East Simi Valley",
    title: "Where I chose home",
    body: "The zip I chose for my own family — same honest breakdown, no gloss.",
    href: "https://kareemjamaltherealtor.com/93063",
  },
  {
    num: "03",
    code: "91304 · West Hills",
    title: "Where I learned to build",
    body: "Construction costs, ADU potential, and the real numbers behind a renovation.",
    href: "https://kareemjamaltherealtor.com/91304",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function ZipCards() {
  const reduced = useReducedMotion();

  return (
    <section
      id="zips"
      className="bg-gradient-to-b from-paper to-[#F7F1E7] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto mb-10 max-w-xl text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
            Start here
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-medium text-navy">
            Three zip codes.{" "}
            <em className="font-normal italic text-gold-deep">One real story.</em>
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {zips.map((z, i) => (
            <motion.a
              key={z.href}
              href={z.href}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease }}
              whileHover={reduced ? undefined : { y: -6 }}
              whileTap={{ scale: 0.985 }}
              className="group overflow-hidden rounded-2xl bg-navy text-cream shadow-lg"
            >
              <div aria-hidden="true" className="flex items-center justify-between gap-3 border-b border-gold/25 px-6 py-6">
                <span className="font-display text-4xl font-normal text-gold-light">{z.code.split(" · ")[0]}</span>
                <span className="text-xs font-semibold tracking-widest text-cream/70">{z.num}</span>
              </div>
              <div className="space-y-2 p-5">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-gold">
                  {z.code}
                </p>
                <h3 className="font-display text-xl text-cream">{z.title}</h3>
                <p className="text-sm leading-relaxed text-cream/70">{z.body}</p>
                <p className="pt-2 text-xs font-bold uppercase tracking-wide text-gold-light transition group-hover:translate-x-1">
                  Open free →
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
