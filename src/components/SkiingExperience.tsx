import { EDITORIAL_MEDIA } from '../data/catalog';
import { Reveal } from './Reveal';

export function SkiingExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#08111E] text-[#F7F9FB] py-24 sm:py-32 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Editorial intro */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-18">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8CA8C8] mb-3 flex items-center gap-3">
                <span className="inline-block w-5 h-px bg-[#1D7BFF]" />
                02 / The Skiing Experience
              </p>
              <h2
                id="experience-heading"
                className="font-display font-medium text-[2.1rem] sm:text-[2.9rem] lg:text-[3.5rem] leading-[1.02] tracking-[-0.028em] text-white"
              >
                Born where weather decides the line.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-[14px] sm:text-[15px] text-[#B9C7D8] leading-relaxed font-light">
                Every Powder Hound graphic starts on the mountain — early lifts, wind-scoured ridges, waist-deep turns, and the stories traded around the table long after last chair.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Lead monumental full-width powder photograph */}
        <Reveal>
          <figure className="group relative overflow-hidden bg-[#0D1A2B]">
            <div className="aspect-[16/10] sm:aspect-[16/8.6] w-full overflow-hidden">
              <img
                src={EDITORIAL_MEDIA.experienceLead.src}
                alt={EDITORIAL_MEDIA.experienceLead.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[center_42%] editorial-photo transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,17,30,0) 52%, rgba(8,17,30,0.78) 100%)',
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-lg">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#8FBCEB] mb-2">
                  63°18&apos;N · Trøndelag, Norway
                </p>
                <p className="font-display text-[20px] sm:text-[26px] leading-tight tracking-[-0.015em] text-white font-medium">
                  First light across wind-loaded coastal powder.
                </p>
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/65 shrink-0">
                Frame 01 — Deep Powder
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Asymmetric 12-column editorial spread */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left major action frame: explosive powder stop */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <figure className="group">
              <div className="aspect-[4/3] sm:aspect-[5/4] overflow-hidden bg-[#0D1A2B]">
                <img
                  src={EDITORIAL_MEDIA.experienceSpray.src}
                  alt={EDITORIAL_MEDIA.experienceSpray.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center editorial-photo-cool transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-4 border-t border-white/12 mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-[17px] font-medium text-white tracking-[-0.01em]">
                    Velocity &amp; Edge Control
                  </h3>
                  <p className="text-[13px] text-[#98A9BE] mt-0.5">
                    Deep turns, crisp mountain air, and the kind of powder morning worth wearing off the slope.
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50 shrink-0 hidden sm:inline">
                  Obergurgl · 2,840 M
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right stacked column: aerial flight + manifesto note */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <Reveal delayMs={140}>
              <figure className="group">
                <div className="aspect-[16/11] overflow-hidden bg-[#0D1A2B]">
                  <img
                    src={EDITORIAL_MEDIA.experienceAerial.src}
                    alt={EDITORIAL_MEDIA.experienceAerial.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_35%] editorial-photo-cool transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-4 border-t border-white/12 mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[17px] font-medium text-white tracking-[-0.01em]">
                      Aerial Composure
                    </h3>
                  <p className="text-[13px] text-[#98A9BE] mt-0.5">
                    Bluebird skies, clean landings, and the unhurried energy that powers every winter graphic.
                  </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50 shrink-0 hidden sm:inline">
                    Frame 03
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delayMs={180}>
              <blockquote className="pl-6 border-l border-[#1D7BFF] py-1">
                <p className="font-display text-[21px] sm:text-[24px] leading-[1.28] tracking-[-0.015em] text-white/95 font-normal">
                  &ldquo;When your eyes stay clear and your shoulders move without tension, the steepest face turns quiet.&rdquo;
                </p>
                <footer className="mt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#889EB8]">
                  Henrik Lindholm — Lead Alpine Guide, Chamonix
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delayMs={220}>
              <figure className="group">
                <div className="aspect-[16/10] overflow-hidden bg-[#0D1A2B]">
                  <img
                    src={EDITORIAL_MEDIA.experienceCrest.src}
                    alt={EDITORIAL_MEDIA.experienceCrest.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_45%] editorial-photo transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-3.5 border-t border-white/12 mt-3.5 flex items-baseline justify-between gap-4">
                  <span className="text-[13px] text-[#98A9BE]">
                    Open ridge traverse above Sölden glacier basin.
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50 shrink-0">
                    3,250 M
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
