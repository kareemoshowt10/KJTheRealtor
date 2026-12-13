import { ShimmerButton } from "@/components/ui/shimmer-button";
import { HvsWidget } from "@/components/hvs-widget";

export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="overflow-hidden bg-navy text-cream">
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
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-6 bottom-[10%] top-0 -z-10 bg-[radial-gradient(ellipse_at_55%_35%,rgba(192,160,108,0.21),rgba(87,102,140,0.10)_47%,transparent_73%)]" />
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
                    d="M2 1000V855 C4 801 21 748 34 703 C44 662 51 623 65 610 C81 596 96 605 127 598 C150 593 179 585 208 572 C240 549 273 530 295 503 L297 480 C279 453 273 425 268 408 C253 401 249 374 254 353 C251 333 249 319 257 310 C239 282 245 248 255 221 C264 195 269 183 287 164 C293 146 294 137 305 130 C315 111 340 102 368 98 C390 92 425 95 448 107 C469 117 484 128 498 148 C510 166 513 193 518 209 C521 226 528 244 530 261 C534 279 531 295 523 307 C529 315 526 333 524 348 C523 373 512 393 498 402 L491 411 C495 429 493 455 492 474 L478 506 C507 529 523 546 545 574 C568 591 599 602 634 613 C669 620 689 634 717 647 C738 654 746 664 743 688 C740 710 742 723 747 752 V1000 Z"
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
