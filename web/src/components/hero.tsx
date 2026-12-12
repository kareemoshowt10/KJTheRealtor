import Image from "next/image";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { HvsWidget } from "@/components/hvs-widget";

export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="bg-navy text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 py-9 sm:px-8 sm:py-12 md:grid-cols-[1.16fr_0.84fr] md:gap-12 lg:gap-20 lg:py-16">
          <div>
            <div className="mb-6 border-l border-gold/60 pl-4">
              <p className="font-display text-xl leading-tight sm:text-2xl">Kareem Jamal</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light">
                Rodeo Realty · CA DRE #01998956
              </p>
              <p className="mt-1 text-xs text-cream/75">Raised in Chatsworth &amp; West Hills</p>
            </div>
            <h1 id="hero-title" className="font-display text-[clamp(2.6rem,5.3vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.035em]">
              A clearer path to <em className="block font-normal text-gold-light">what comes next.</em>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/90 md:text-lg">
              Buying your first home, selling a longtime one, or exploring what to do next? I&apos;ll help you see the numbers, understand your options, and move forward on your own timeline.
            </p>
            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              <ShimmerButton href="#start" className="w-full sm:w-auto sm:min-w-[13rem]">
                Plan my next move
              </ShimmerButton>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <a href="tel:+18184027326" className="inline-flex min-h-11 items-center font-semibold text-cream underline-offset-4 hover:underline">
                  Call (818) 402-7326
                </a>
                <a href="#start-here" className="inline-flex min-h-11 items-center font-semibold text-gold-light underline-offset-4 hover:underline">
                  Explore your path
                </a>
              </div>
            </div>
          </div>
          <figure className="relative isolate mx-auto my-0 w-full max-w-[27rem] border border-gold/40 bg-navy-soft p-2 sm:p-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#f7f4ef]">
              <Image
                src="/assets/kareem-jamal-headshot-2026-web.jpg"
                alt="Kareem Jamal"
                fill
                priority
                sizes="(max-width: 480px) calc(100vw - 56px), (max-width: 767px) 408px, (max-width: 1100px) 39vw, 408px"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-gold-light">
              <span>West Valley &amp; Simi Valley</span><span aria-hidden="true">01</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section aria-label="Homeowner planning tool" className="border-b border-gold/25 bg-[#f2ecdf] px-5 py-7 sm:px-8 md:py-10">
        <div className="mx-auto grid max-w-6xl items-center gap-5 md:grid-cols-[0.72fr_1.28fr] md:gap-12">
          <div>
            <p className="font-display text-2xl leading-tight text-navy md:text-3xl">Already own a home?</p>
            <p className="mt-1 max-w-xs text-sm leading-relaxed text-slateink">Start with an estimate before you decide whether to stay, rent, or sell.</p>
          </div>
          <HvsWidget
            compact
            className="scroll-mt-24 shadow-none"
            heading="What's your home worth?"
            subheading="Type your address for a free Equity Snapshot from Kareem."
          />
        </div>
      </section>
    </>
  );
}
