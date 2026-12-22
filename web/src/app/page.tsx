import type { Metadata } from "next";
import { DraftBanner } from "@/components/draft-banner";
import { HomeSchema } from "@/components/home-schema";
import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
  title: "DRAFT · Kareem Jamal | Homeownership, Explained",
  description:
    "Draft prototype homepage. Kitchen-table real estate strategy for Southern California families. Rodeo Realty Fine Estates · CA DRE #01998956.",
};

const chips = [
  {
    label: "What's it worth?",
    fill: "I want an honest read on what my home is really worth right now — not a high-ball listing pitch.",
  },
  {
    label: "Selling a home",
    fill: "I'm considering selling a home in the West Valley. I want to understand the pricing, preparation, costs, and timing before deciding what to do.",
  },
  {
    label: "Buying",
    fill: "I'm looking to buy. I want a local, numbers-first start — not a listing blast.",
  },
  {
    label: "Parents' home",
    fill: "We're figuring out what to do with my parents' home — hold, sell, or transfer. Need a clear starting read.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeSchema />
      <DraftBanner />
      <SiteHeader
        links={[
          { href: "/buyers", label: "Buy" },
          { href: "/sellers", label: "Sell" },
          { href: "/home-value", label: "Home value" },
          { href: "/listings", label: "Listings" },
          { href: "/about", label: "About" },
          { href: "/mission", label: "Mission" },
        ]}
        ctaHref="/contact"
        ctaLabel="Talk"
      />
      <main>
        <section className="bg-navy text-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:py-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                Kareem Jamal · Rodeo Realty Fine Estates
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.4rem)] font-medium leading-[1.05]">
                A clearer path to{" "}
                <em className="font-normal italic text-gold-light">
                  what comes next.
                </em>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/90 md:text-lg">
                Buying your first home, selling a longtime one, or exploring what
                to do next? I&apos;ll help you see the numbers, understand your
                options, and move forward on your own timeline.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="/home-value"
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold px-5 py-3 text-sm font-bold text-navy"
                >
                  Request a free home valuation
                </a>
                <a
                  href="https://www.rodeore.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-cream/35 px-5 py-3 text-sm font-bold text-cream"
                >
                  Search homes on Rodeo Realty
                </a>
                <a
                  href="tel:+18184027326"
                  className="inline-flex min-h-12 items-center justify-center px-2 text-sm font-semibold text-gold-light underline-offset-4 hover:underline"
                >
                  Call (818) 402-7326
                </a>
              </div>
              <p className="mt-5 text-sm text-cream/70">
                Raised in Chatsworth &amp; West Hills · Rodeo Realty Fine Estates
                · CA DRE #01998956
              </p>
            </div>
            <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-gold/35">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/kareem-jamal-headshot-2026-web.jpg"
                alt="Kareem Jamal, Realtor"
                width={749}
                height={1000}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </section>

        <section id="home-value" className="border-b border-gold/25 bg-[#f2ecdf] px-5 py-12 md:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">
                Already own a home?
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-navy md:text-4xl">
                What&apos;s your home worth?
              </h2>
              <p className="mt-3 max-w-lg leading-relaxed text-slateink">
                Start with an estimate before you decide whether to stay, rent,
                or sell. A pocket-level read — not a portal guess. Educational
                only, not an appraisal.
              </p>
            </div>
            <div className="rounded-2xl border border-gold/40 bg-white p-5">
              <p className="text-sm leading-relaxed text-slateink">
                The dedicated request page keeps this path obvious: address,
                goal, and one personal reply.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/home-value"
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-4 py-2 text-sm font-bold text-navy"
                >
                  Open the free valuation request
                </a>
                <a
                  href="/91311/home-value"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-navy/15 px-4 py-2 text-sm font-bold text-navy"
                >
                  91311 Equity Snapshot
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-14 md:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">
              Start here · 10 seconds
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Which seat are you in?
            </h2>
            <p className="mt-3 max-w-2xl text-slateink">
              Pick one. I&apos;ll meet you there — no pressure, no drip list.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  kicker: "Buying",
                  title: "Buy smart. Win the right home.",
                  body: "Finding a house is easy. Winning the right one — at the right terms, with your long-term wealth in mind — is where representation matters.",
                  href: "/buyers",
                  cta: "Buyer path →",
                },
                {
                  kicker: "Selling",
                  title: "Sell with a real strategy.",
                  body: "Most homes get listed. Yours gets positioned — priced on leverage, marketed like a brand, and negotiated to protect equity.",
                  href: "/sellers",
                  cta: "Seller path →",
                },
                {
                  kicker: "Families",
                  title: "Hold, sell, or transfer — carefully.",
                  body: "Parents and adult children often share the table. I run both versions before anyone puts a sign in the yard.",
                  href: "/mission",
                  cta: "Family mission →",
                },
              ].map((card) => (
                <a
                  key={card.href}
                  href={card.href}
                  className="rounded-xl border border-[#e4d8c4] bg-white p-5 transition hover:border-gold/70"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">
                    {card.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slateink">
                    {card.body}
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold">
                    {card.cta}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f2ecdf] px-5 py-14 md:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">
              Homes for sale
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Search listings on{" "}
              <em className="font-normal italic text-gold-deep">Rodeo Realty.</em>
            </h2>
            <p className="mt-3 max-w-2xl text-slateink">
              Listing search lives on the brokerage site. The on-site CRMLS IDX
              page stays available if you want the existing search experience.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <a
                href="https://www.rodeore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#e4d8c4] bg-white p-5"
              >
                <h3 className="font-display text-2xl">Rodeo Realty search</h3>
                <p className="mt-2 text-sm text-slateink">
                  Browse current inventory through Rodeo Realty.
                </p>
              </a>
              <a
                href="/listings"
                className="rounded-xl border border-[#e4d8c4] bg-white p-5"
              >
                <h3 className="font-display text-2xl">Current representation</h3>
                <p className="mt-2 text-sm text-slateink">
                  Homes I&apos;m representing, with listing links pointed at
                  rodeore.com.
                </p>
              </a>
              <a
                href="/mls-search"
                className="rounded-xl border border-[#e4d8c4] bg-white p-5"
              >
                <h3 className="font-display text-2xl">CRMLS IDX</h3>
                <p className="mt-2 text-sm text-slateink">
                  The existing live MLS search page remains in place.
                </p>
              </a>
              <a
                href="https://www.rodeore.com/real-estate-agent/2094/kareem-jamal"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#e4d8c4] bg-white p-5"
              >
                <h3 className="font-display text-2xl">Rodeo Realty profile</h3>
                <p className="mt-2 text-sm text-slateink">
                  Agent page and brokerage listing tools.
                </p>
              </a>
            </div>
          </div>
        </section>

        <section className="px-5 py-14 md:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-medium md:text-4xl">
              Three zip codes. <em className="font-normal italic text-gold-deep">One real story.</em>
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <a href="/91311" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">91311 · Chatsworth</p>
                <h3 className="mt-2 font-display text-2xl">Where I&apos;m from</h3>
              </a>
              <a href="/93063" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">93063 · East Simi Valley</p>
                <h3 className="mt-2 font-display text-2xl">Where I chose home</h3>
              </a>
              <a href="/91304" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">91304 · West Hills</p>
                <h3 className="mt-2 font-display text-2xl">Where I learned to build</h3>
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#f2ecdf] px-5 py-14 md:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-medium md:text-4xl">
              Take the value. <em className="font-normal italic text-gold-deep">Start with these.</em>
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <a href="/first-home-plan" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <h3 className="font-display text-2xl">Your First Home Plan</h3>
                <p className="mt-2 text-sm text-slateink">Pick what is keeping you renting. Get a practical next step.</p>
              </a>
              <a href="/buyer-fieldbook" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <h3 className="font-display text-2xl">The Buyer Fieldbook</h3>
                <p className="mt-2 text-sm text-slateink">Plan cash, compare homes, and make sense of the language.</p>
              </a>
              <a href="/seller-presentation" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <h3 className="font-display text-2xl">The Seller Walkthrough</h3>
                <p className="mt-2 text-sm text-slateink">Preparation, pricing, estimated costs, and the sale timeline.</p>
              </a>
              <a href="/about" className="rounded-xl border border-[#e4d8c4] bg-white p-5">
                <h3 className="font-display text-2xl">The family business never ended.</h3>
                <p className="mt-2 text-sm text-slateink">Before I was a Realtor, I was a West Valley kid in a family that built things.</p>
              </a>
            </div>
          </div>
        </section>

        <section id="start" className="bg-navy px-5 py-16 text-cream md:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                When you&apos;re ready
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium md:text-4xl">
                The library is free.{" "}
                <em className="font-normal italic text-gold-light">
                  So is the first conversation.
                </em>
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-cream/80">
                Tell me what you&apos;re working toward. One personal reply from
                me — a real starting strategy, not a sales script.
              </p>
              <p className="mt-6 text-lg">
                <a href="tel:+18184027326" className="hover:text-gold-light">
                  (818) 402-7326
                </a>
                <span className="mt-1 block text-sm text-cream/60">Call or text</span>
              </p>
              <p className="mt-4 text-lg">
                <a href="mailto:kjamal@rodeore.com" className="hover:text-gold-light">
                  kjamal@rodeore.com
                </a>
              </p>
            </div>
            <LeadForm
              title="Kitchen-table start"
              subject="DRAFT homepage conversation — kareemjamaltherealtor.com"
              source="draft prototype homepage"
              chips={chips}
              showPhone
            />
          </div>
        </section>
      </main>
      <SiteFooter note="DRAFT prototype — not the live site" />
    </>
  );
}
