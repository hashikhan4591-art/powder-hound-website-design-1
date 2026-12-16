import React, { useState } from 'react';
import {
  EDITORIAL_MEDIA,
  filterProductsByCategory,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from './BrandMark';
import { Reveal } from './Reveal';

interface CategoryCollectionsProps {
  onSelectCategory: (category: ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
}

interface DisciplineCard {
  title: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
  objectPosition?: string;
  targetCategory: ProductCategory;
}

const DISCIPLINES: DisciplineCard[] = [
  {
    title: 'Long Sleeves',
    tag: '6.1 oz Garment-Dyed',
    description: 'Heavyweight ring-spun cotton crewnecks with a soft-washed, broken-in feel.',
    image: EDITORIAL_MEDIA.categoryTouring.src,
    alt: EDITORIAL_MEDIA.categoryTouring.alt,
    objectPosition: 'object-[center_58%]',
    targetCategory: 'Long Sleeves',
  },
  {
    title: 'Mountain Series',
    tag: 'Steep-Line Prints',
    description: 'Bold tri-blend graphics built for skiers who never back down from the drop.',
    image: EDITORIAL_MEDIA.categoryAllMountain.src,
    alt: EDITORIAL_MEDIA.categoryAllMountain.alt,
    objectPosition: 'object-[center_42%]',
    targetCategory: 'Mountain Series',
  },
  {
    title: 'Après-Ski Edit',
    tag: 'Last Chair to Lodge',
    description: 'Relaxed tees and long sleeves made for chalet decks, cold drinks, and warm tables.',
    image: EDITORIAL_MEDIA.categoryExpedition.src,
    alt: EDITORIAL_MEDIA.categoryExpedition.alt,
    objectPosition: 'object-[center_72%]',
    targetCategory: 'Après-Ski',
  },
  {
    title: 'Signature Crest',
    tag: 'Brand Icons',
    description: 'Original Powder Hound emblems pairing alpine peaks with classic winter sunset tones.',
    image: EDITORIAL_MEDIA.categoryOptics.src,
    alt: EDITORIAL_MEDIA.categoryOptics.alt,
    objectPosition: 'object-[68%_55%]',
    targetCategory: 'Signature Crest',
  },
];

const APPAREL_INDEX: {
  label: string;
  category: ProductCategory;
  leadProductId: string;
}[] = [
  { label: 'Graphic Tees', category: 'Graphic Tees', leadProductId: 'powder-hound-crest-tee' },
  { label: 'Long Sleeves', category: 'Long Sleeves', leadProductId: 'apres-ski-instructor-ls' },
  { label: 'Signature Crest Series', category: 'Signature Crest', leadProductId: 'endless-ski-season-tee' },
  { label: 'Après-Ski Edit', category: 'Après-Ski', leadProductId: 'powder-pals-cold-beers-tee' },
  { label: 'Mountain Series', category: 'Mountain Series', leadProductId: 'going-down-that-tee' },
];

export function CategoryCollections({
  onSelectCategory,
  onInspectProduct,
}: CategoryCollectionsProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      id="edits"
      aria-labelledby="edits-heading"
      className="bg-[#F7F9FB] text-[#111418] py-24 sm:py-32 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9DFE6]">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#66707D] mb-3 flex items-center gap-3">
                <span className="inline-block w-5 h-px bg-[#0052CC]" />
                05 / Curated Edits
              </p>
              <h2
                id="edits-heading"
                className="font-display font-medium text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.04] tracking-[-0.028em]"
              >
                Shop by Collection
              </h2>
            </div>
            <p className="text-[14px] text-[#4E5661] max-w-sm leading-relaxed">
              Explore our ten-piece Winter 2026 merch drop grouped by silhouette and mountain mood.
            </p>
          </div>
        </Reveal>

        {/* 4 full-bleed photographic discipline tiles */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {DISCIPLINES.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <button
                type="button"
                onClick={() => onSelectCategory(item.targetCategory)}
                className="group relative w-full aspect-[3/4.1] overflow-hidden bg-[#0E1A2A] text-left flex flex-col justify-end cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0052CC]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover ${item.objectPosition ?? 'object-center'} editorial-photo transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(8,17,30,0.08) 0%, rgba(8,17,30,0.18) 46%, rgba(8,17,30,0.88) 100%)',
                  }}
                />
                <div className="relative z-10 p-6 flex flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9BC2EE]">
                    {item.tag}
                  </span>
                  <div className="flex items-end justify-between gap-3">
                    <h3 className="font-display text-[22px] leading-[1.1] font-medium text-white tracking-[-0.015em]">
                      {item.title}
                    </h3>
                    <ArrowUpRightIcon
                      size={17}
                      className="text-white/85 shrink-0 mb-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-white/75 line-clamp-2 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Crisp architectural directory of all apparel categories */}
        <Reveal>
          <div className="mt-20 pt-10 border-t border-[#D9DFE6]">
            <div className="flex items-center justify-between mb-6">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#66707D]">
                Complete Merch Index — AW26
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#111418] border-b border-[#111418] pb-0.5 hover:opacity-65 transition-opacity cursor-pointer"
              >
                View All {String(PRODUCTS.length).padStart(2, '0')} Pieces
              </button>
            </div>

            <div className="divide-y divide-[#D9DFE6] border-y border-[#D9DFE6]">
              {APPAREL_INDEX.map((entry) => {
                const lead = PRODUCTS.find((p) => p.id === entry.leadProductId);
                const count = String(
                  filterProductsByCategory(PRODUCTS, entry.category).length
                ).padStart(2, '0');
                return (
                  <div
                    key={entry.label}
                    className="group py-4 sm:py-5 flex items-center justify-between gap-6 transition-colors hover:bg-[#EEF1F5]/75 px-2 sm:px-3"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCategory(entry.category)}
                      className="flex items-baseline gap-4 sm:gap-8 text-left flex-1 cursor-pointer"
                    >
                      <span className="font-mono text-[11px] tracking-[0.16em] text-[#66707D] tabular-nums">
                        {count}
                      </span>
                      <span className="font-display text-[19px] sm:text-[24px] font-medium tracking-[-0.015em] text-[#111418] group-hover:text-[#1A3B66] transition-colors">
                        {entry.label}
                      </span>
                    </button>

                    <div className="flex items-center gap-6">
                      {lead && (
                        <button
                          type="button"
                          onClick={() => onInspectProduct(lead)}
                          className="hidden md:inline-flex items-center gap-3 text-[12px] text-[#5B6470] hover:text-[#111418] transition-colors cursor-pointer"
                        >
                          <span>{lead.name}</span>
                          <span className="font-mono text-[11px] text-[#111418]">
                            €{lead.price}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectCategory(entry.category)}
                        aria-label={`Browse ${entry.label}`}
                        className="text-[#111418] p-1 transition-transform duration-300 group-hover:translate-x-1 cursor-pointer"
                      >
                        <ArrowRightIcon size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Minimalist Alpine Dispatch split panel */}
        <Reveal>
          <div className="mt-20 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 border border-[#D9DFE6] bg-white overflow-hidden">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#1A3B66]">
              <img
                src={EDITORIAL_MEDIA.dispatchTracks.src}
                alt={EDITORIAL_MEDIA.dispatchTracks.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center editorial-photo"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#0052CC] font-medium mb-3">
                Alpine Dispatch
              </p>
              <h3 className="font-display font-medium text-[28px] sm:text-[34px] leading-[1.06] tracking-[-0.025em] text-[#111418]">
                Seasonal releases, field notes, and early access.
              </h3>
              <p className="mt-3 text-[14px] text-[#535C68] leading-relaxed max-w-md">
                First word from Powder Hound Apparel. Limited tee drops, new graphic releases, and winter dispatches — sent sparingly.
              </p>

              {subscribed ? (
                <div className="mt-8 border border-[#D9DFE6] bg-[#F7F9FB] px-5 py-4 flex items-center gap-3 text-[13px] text-[#111418]">
                  <CheckIcon className="text-[#0052CC] shrink-0" />
                  <span>
                    Thank you. Your preview preference has been noted for this session.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleDispatchSubmit}
                  className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md"
                >
                  <label htmlFor="dispatch-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="dispatch-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="flex-1 bg-[#F7F9FB] border border-[#CFD6DF] px-4 py-3.5 text-[13px] text-[#111418] placeholder:text-[#7D8794] focus:outline-none focus:border-[#08111E] transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-[#08111E] text-white px-6 py-3.5 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#1A3B66] transition-colors shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              <p className="mt-3 text-[11px] text-[#7A8491]">
                Frontend visual showcase — no personal data is transmitted or stored.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
