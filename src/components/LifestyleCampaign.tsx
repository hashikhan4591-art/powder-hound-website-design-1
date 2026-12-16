import { EDITORIAL_MEDIA } from '../data/catalog';
import { Reveal } from './Reveal';

const TESTING_GROUNDS = [
  { name: 'Chamonix-Mont-Blanc', coords: '45°55\'N · 06°52\'E', elevation: '3,842 M' },
  { name: 'Verbier', coords: '46°05\'N · 07°13\'E', elevation: '3,330 M' },
  { name: 'Serfaus · Tirol', coords: '47°02\'N · 10°36\'E', elevation: '2,828 M' },
  { name: 'Colere · Lombardia', coords: '45°58\'N · 10°05\'E', elevation: '2,250 M' },
];

export function LifestyleCampaign() {
  return (
    <section
      id="campaign"
      aria-labelledby="campaign-heading"
      className="bg-[#10151C] text-[#F7F9FB]"
    >
      {/* Monumental full-bleed campaign banner */}
      <div className="relative w-full min-h-[68vh] sm:min-h-[78vh] overflow-hidden flex items-end">
        <img
          src={EDITORIAL_MEDIA.campaignBanner.src}
          alt={EDITORIAL_MEDIA.campaignBanner.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center editorial-photo-cool"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,21,28,0.25) 0%, rgba(16,21,28,0.12) 40%, rgba(16,21,28,0.86) 100%)',
          }}
        />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A4BBD4] mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-[#1D7BFF]" />
              04 / Autumn · Winter Campaign
            </p>
            <h2
              id="campaign-heading"
              className="font-display font-medium text-[2.4rem] sm:text-[3.6rem] lg:text-[4.6rem] leading-[0.98] tracking-[-0.032em] text-white max-w-3xl"
            >
              Between silence and descent.
            </h2>
            <p className="mt-5 text-[14px] sm:text-[16px] text-[#D0DCE9]/90 max-w-xl leading-relaxed font-light">
              Four hours climbing in frozen shadow for four minutes of unbroken snow. Our Winter 2026 campaign celebrates the skiers, ridges, and mountain culture behind Powder Hound Apparel.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Asymmetric 3-frame lookbook triptych */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left editorial monochrome Chamonix ridge */}
          <Reveal className="md:col-span-4 md:mt-12">
            <figure className="group">
              <div className="aspect-[4/4.6] overflow-hidden bg-[#18202B]">
                <img
                  src={EDITORIAL_MEDIA.campaignChamonix.src}
                  alt={EDITORIAL_MEDIA.campaignChamonix.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-4 pt-3.5 border-t border-white/12">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8899AD]">
                  Plate I · Chamonix North Ridge
                </p>
                <p className="mt-1 font-display text-[17px] text-white font-medium">
                  The Knife-Edge Traverse
                </p>
              </figcaption>
            </figure>
          </Reveal>

          {/* Center tall lifestyle portrait */}
          <Reveal className="md:col-span-4" delayMs={90}>
            <figure className="group">
              <div className="aspect-[3/4.35] overflow-hidden bg-[#18202B]">
                <img
                  src={EDITORIAL_MEDIA.campaignNordic.src}
                  alt={EDITORIAL_MEDIA.campaignNordic.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_28%] editorial-photo transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-4 pt-3.5 border-t border-white/12">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8899AD]">
                  Plate II · Northern Latitude
                </p>
                <p className="mt-1 font-display text-[17px] text-white font-medium">
                  Below-Zero Restraint
                </p>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right Dolomite / Italian Alps steep powder */}
          <Reveal className="md:col-span-4 md:mt-20" delayMs={180}>
            <figure className="group">
              <div className="aspect-[4/4.2] overflow-hidden bg-[#18202B]">
                <img
                  src={EDITORIAL_MEDIA.campaignDolomites.src}
                  alt={EDITORIAL_MEDIA.campaignDolomites.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[66%_45%] editorial-photo transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-4 pt-3.5 border-t border-white/12">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8899AD]">
                  Plate III · Italian Alps
                </p>
                <p className="mt-1 font-display text-[17px] text-white font-medium">
                  Gravity Unfiltered
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Quiet testing grounds coordinate index */}
        <Reveal>
          <div className="mt-20 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {TESTING_GROUNDS.map((site) => (
              <div key={site.name}>
                <p className="font-display text-[15px] font-medium text-white">
                  {site.name}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.16em] uppercase text-white/50">
                  {site.coords} · {site.elevation}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
