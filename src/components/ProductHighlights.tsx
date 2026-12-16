import { EDITORIAL_MEDIA, PRODUCTS, type Product } from '../data/catalog';
import { ArrowRightIcon } from './BrandMark';
import { Reveal } from './Reveal';

interface ProductHighlightsProps {
  onInspectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

interface HighlightRow {
  index: string;
  eyebrow: string;
  headline: string;
  productId: string;
  secondaryProductId?: string;
  editorialImage: string;
  editorialAlt: string;
  editorialCaption: string;
  imageObjectPosition?: string;
  reversed?: boolean;
}

const HIGHLIGHTS: HighlightRow[] = [
  {
    index: '01',
    eyebrow: 'Signature Crest',
    headline: 'Powder Hound Classic Crest Tee',
    productId: 'powder-hound-crest-tee',
    secondaryProductId: 'endless-ski-season-tee',
    editorialImage: EDITORIAL_MEDIA.highlightShell.src,
    editorialAlt: EDITORIAL_MEDIA.highlightShell.alt,
    editorialCaption: 'Inspired by high-alpine days · Sölden, Austria',
    imageObjectPosition: 'object-[center_24%]',
  },
  {
    index: '02',
    eyebrow: 'Mountain Series',
    headline: 'Going Down That! Graphic Tee',
    productId: 'going-down-that-tee',
    secondaryProductId: 'dont-follow-me-tee',
    editorialImage: EDITORIAL_MEDIA.highlightOptics.src,
    editorialAlt: EDITORIAL_MEDIA.highlightOptics.alt,
    editorialCaption: 'Steep faces & clear lines · Built for skiers who drop in first',
    imageObjectPosition: 'object-center',
    reversed: true,
  },
  {
    index: '03',
    eyebrow: 'Heavyweight Long Sleeve',
    headline: 'Après Ski Instructor Long Sleeve',
    productId: 'apres-ski-instructor-ls',
    secondaryProductId: 'apres-martini-ls',
    editorialImage: EDITORIAL_MEDIA.highlightTouring.src,
    editorialAlt: EDITORIAL_MEDIA.highlightTouring.alt,
    editorialCaption: 'Dawn laps to 4 PM terrace · Garment-dyed 6.1 oz cotton',
    imageObjectPosition: 'object-[center_62%]',
  },
];

export function ProductHighlights({
  onInspectProduct,
  onQuickAdd,
}: ProductHighlightsProps) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="bg-[#EEF1F5] text-[#111418] py-24 sm:py-32 lg:py-36 border-y border-[#D9DFE6]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#CFD6DF]">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#5C6673] mb-3 flex items-center gap-3">
                <span className="inline-block w-5 h-px bg-[#0052CC]" />
                03 / Merch Highlights
              </p>
              <h2
                id="highlights-heading"
                className="font-display font-medium text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.04] tracking-[-0.028em]"
              >
                Signature Editions
              </h2>
            </div>
            <p className="text-[14px] text-[#4E5661] max-w-sm leading-relaxed">
              Standout tees and heavyweight long sleeves paired alongside the alpine moments that inspire every print.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-[#CFD6DF]">
          {HIGHLIGHTS.map((row) => {
            const product = PRODUCTS.find((p) => p.id === row.productId);
            const secondary = row.secondaryProductId
              ? PRODUCTS.find((p) => p.id === row.secondaryProductId)
              : undefined;
            if (!product) return null;

            return (
              <div
                key={row.index}
                className="py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                {/* Large on-mountain editorial photograph */}
                <Reveal
                  className={`lg:col-span-7 flex flex-col ${
                    row.reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="group relative flex-1 min-h-[360px] sm:min-h-[480px] lg:min-h-[620px] overflow-hidden bg-[#16202C]">
                    <img
                      src={row.editorialImage}
                      alt={row.editorialAlt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${row.imageObjectPosition ?? 'object-center'} editorial-photo transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]`}
                    />
                  </div>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#5E6875]">
                    {row.index} — {row.editorialCaption}
                  </p>
                </Reveal>

                {/* Dedicated studio product specification panel */}
                <Reveal
                  delayMs={100}
                  className={`lg:col-span-5 flex flex-col justify-between bg-[#F7F9FB] border border-[#D9DFE6] p-6 sm:p-8 lg:p-10 ${
                    row.reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0052CC] font-medium">
                        {row.eyebrow}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#66707D]">
                        {product.sku}
                      </span>
                    </div>

                    {/* Studio product preview */}
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="group studio-frame w-full aspect-[4/3.55] overflow-hidden flex items-center justify-center border border-[#E3E8EE] mb-7 cursor-pointer"
                      aria-label={`Inspect ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-contain ${product.blendWhite ? 'p-2 sm:p-4 mix-blend-multiply' : 'p-5 sm:p-7'} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]`}
                      />
                    </button>

                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display font-medium text-[26px] sm:text-[30px] leading-tight tracking-[-0.02em] text-[#111418]">
                        {product.name}
                      </h3>
                      <span className="font-mono text-[17px] text-[#111418] tabular-nums shrink-0">
                        €{product.price}
                      </span>
                    </div>

                    <p className="mt-3 text-[14px] text-[#4A525D] leading-relaxed">
                      {product.description}
                    </p>

                    {/* Hairline technical specification sheet */}
                    <dl className="mt-6 border-t border-[#D9DFE6] divide-y divide-[#E4E9EF]">
                      {product.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="py-2.5 flex items-center justify-between gap-4 text-[12px]"
                        >
                          <dt className="font-mono uppercase tracking-[0.14em] text-[#66707D] text-[10px]">
                            {spec.label}
                          </dt>
                          <dd className="font-medium text-[#111418]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-7 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="inline-flex items-center justify-center gap-2 bg-[#08111E] text-white px-5 py-3.5 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#1A3B66] transition-colors cursor-pointer"
                      >
                        Full Details
                        <ArrowRightIcon size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex items-center justify-center border border-[#111418] text-[#111418] px-5 py-3.5 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#111418] hover:text-white transition-colors cursor-pointer"
                      >
                        Add to Bag
                      </button>
                    </div>

                    {secondary && (
                      <button
                        type="button"
                        onClick={() => onInspectProduct(secondary)}
                        className="w-full pt-3 border-t border-[#E4E9EF] flex items-center justify-between text-[12px] text-[#4A525D] hover:text-[#111418] transition-colors cursor-pointer"
                      >
                        <span>
                          Paired with{' '}
                          <strong className="font-medium text-[#111418]">
                            {secondary.name}
                          </strong>
                        </span>
                        <span className="font-mono text-[11px]">
                          €{secondary.price} →
                        </span>
                      </button>
                    )}
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
