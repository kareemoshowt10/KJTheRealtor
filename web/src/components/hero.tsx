import { ShimmerButton } from "@/components/ui/shimmer-button";
import { HvsWidget } from "@/components/hvs-widget";

export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="overflow-hidden bg-navy text-cream md:bg-[radial-gradient(ellipse_at_76%_42%,rgba(192,160,108,0.14),transparent_38%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-2 px-5 pt-9 sm:px-8 sm:pt-12 md:grid-cols-[1.16fr_0.84fr] md:gap-12 md:py-7 lg:gap-20 lg:py-9">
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
          <figure className="relative isolate mx-auto my-0 w-full max-w-[19rem] sm:max-w-[23rem] md:max-w-[27rem]">
            <svg
              role="img"
              aria-labelledby="portrait-title"
              viewBox="0 0 749 1000"
              className="block h-auto w-full"
            >
              <title id="portrait-title">Kareem Jamal</title>
              <defs>
                {/* Mask the seamless studio backdrop in the browser. The original photograph stays untouched. */}
                <linearGradient id="hero-portrait-fade" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="67%" stopColor="black" stopOpacity="0" />
                  <stop offset="83%" stopColor="black" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="black" stopOpacity="1" />
                </linearGradient>
                <mask id="hero-portrait-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="749" height="1000">
                  <path
                    fill="white"
                    d="M395 92 L369 94 L361 98 L332 108 L318 120 L310 122 L294 144 L286 164 L273 182 L273 184 L264 200 L260 212 L256 218 L255 224 L251 234 L250 252 L248 262 L248 278 L251 290 L259 306 L255 320 L256 372 L261 388 L265 394 L273 402 L279 426 L287 442 L301 462 L300 498 L298 502 L291 510 L286 520 L276 530 L229 566 L184 580 L157 590 L130 594 L112 598 L80 606 L76 608 L66 618 L61 628 L55 646 L41 674 L35 712 L28 734 L28 738 L21 762 L20 770 L15 784 L15 788 L9 810 L5 834 L5 840 L3 846 L3 998 L745 998 L745 762 L740 754 L737 746 L737 738 L740 726 L740 686 L738 680 L736 676 L730 670 L717 662 L706 658 L680 654 L622 622 L600 612 L546 584 L496 534 L491 526 L477 514 L475 504 L471 500 L472 454 L484 432 L498 424 L498 418 L493 404 L503 400 L510 394 L520 376 L520 372 L522 366 L522 346 L524 334 L524 318 L523 312 L520 308 L519 304 L523 290 L529 280 L529 264 L524 240 L524 232 L519 212 L518 192 L512 178 L510 170 L496 148 L490 142 L488 138 L474 124 L466 118 L464 114 L460 110 L450 104 L439 100 L425 98 L401 92 Z"
                  />
                  <rect width="749" height="1000" fill="url(#hero-portrait-fade)" />
                </mask>
              </defs>
              <image
                href="/assets/kareem-jamal-headshot-2026-web.jpg"
                width="749"
                height="1000"
                mask="url(#hero-portrait-mask)"
              />
            </svg>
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
