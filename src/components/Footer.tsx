import type { ProductCategory } from '../data/catalog';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onSelectCategory, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#08111E] text-[#F7F9FB] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/12">
          {/* Brand identity column */}
          <div className="lg:col-span-4 lg:pr-10">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              className="inline-flex items-center gap-3 text-white hover:opacity-80 transition-opacity"
            >
              <BrandMark className="w-6 h-4" />
              <span className="font-display font-semibold text-[14px] tracking-[0.22em] uppercase">
                Powder Hound
              </span>
            </a>
            <p className="mt-5 text-[13.5px] leading-relaxed text-[#9AAABD] max-w-xs font-light">
              Original alpine graphic tees and heavyweight long sleeves made for powder days, travel, and life after last chair.
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
              Powder Hound Apparel · AW26
            </p>
          </div>

          {/* Apparel */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-5">
              Apparel
            </h3>
            <ul className="space-y-3 text-[13px] text-[#C5D1DF]">
              {(
                [
                  ['All Merch', 'All'],
                  ['Graphic Tees', 'Graphic Tees'],
                  ['Long Sleeves', 'Long Sleeves'],
                  ['Signature Crest', 'Signature Crest'],
                  ['Après-Ski', 'Après-Ski'],
                  ['Mountain Series', 'Mountain Series'],
                ] as [string, ProductCategory][]
              ).map(([label, cat]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-[13px] text-[#C5D1DF]">
              {[
                ['Featured Collection', 'collection'],
                ['Skiing Experience', 'experience'],
                ['Merch Highlights', 'highlights'],
                ['AW26 Campaign', 'campaign'],
                ['Curated Edits', 'edits'],
              ].map(([label, target]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(target)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-5">
              Materials
            </h3>
            <ul className="space-y-3 text-[13px] text-[#C5D1DF]">
              <li>
                <span className="text-[#9AAABD]">100% Ring-Spun Cotton</span>
              </li>
              <li>
                <span className="text-[#9AAABD]">6.1 oz Heavyweight Jersey</span>
              </li>
              <li>
                <span className="text-[#9AAABD]">4.5 oz Perfect Tri-Blend</span>
              </li>
              <li>
                <span className="text-[#9AAABD]">Garment-Dyed Wash</span>
              </li>
              <li>
                <span className="text-[#9AAABD]">Pre-Shrunk Unisex Fit</span>
              </li>
            </ul>
          </div>

          {/* Studio / Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-5">
              Design Studio
            </h3>
            <address className="not-italic space-y-2.5 text-[13px] text-[#9AAABD] leading-relaxed">
              <p>
                Rue du Dr Paccard 48
                <br />
                74400 Chamonix-Mont-Blanc
                <br />
                France
              </p>
              <p className="pt-2 text-[#C5D1DF]">studio@powderhound.alpine</p>
              <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/45 pt-1">
                45°55&apos;25&quot;N · 06°52&apos;10&quot;E
              </p>
            </address>
          </div>
        </div>

        {/* Bottom legal & region strip */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.16em] uppercase text-white/45">
          <p>© 2026 Powder Hound Apparel. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>Frontend Visual Showcase</span>
            <span>EUR € / EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
