import {
  filterProductsByCategory,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import { ArrowUpRightIcon } from './BrandMark';
import { Reveal } from './Reveal';

interface FeaturedCollectionProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
}

interface ProductTileProps {
  product: Product;
  variant: 'wide-pair' | 'standard' | 'compact';
  onInspect: (product: Product) => void;
  delayMs?: number;
}

function ProductTile({
  product,
  variant,
  onInspect,
  delayMs = 0,
}: ProductTileProps) {
  const aspectClass =
    variant === 'wide-pair'
      ? 'aspect-[4/3.6] sm:aspect-[4/3.15]'
      : variant === 'standard'
        ? 'aspect-[4/4.35]'
        : 'aspect-[4/4.65]';

  return (
    <Reveal delayMs={delayMs} className="h-full">
      <article className="group h-full flex flex-col">
        <button
          type="button"
          onClick={() => onInspect(product)}
          className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0052CC]"
        >
          {/* Seamless cool-stone studio frame */}
          <div
            className={`studio-frame w-full ${aspectClass} overflow-hidden flex items-center justify-center border border-[#E4E9EF] transition-colors duration-500 group-hover:border-[#BAC4D0]`}
          >
            <img
              src={product.image}
              alt={`${product.name} in ${product.colorName}`}
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-contain ${product.imagePadding ?? 'p-6'} ${product.blendWhite ? 'mix-blend-multiply' : ''} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]`}
            />

            {/* Minimal category label in top-left */}
            <span className="absolute top-3.5 left-4 z-10 font-mono text-[10px] tracking-[0.16em] uppercase text-[#66707D]">
              {product.subcategory}
            </span>

            {/* Crisp architectural inspect bar on hover */}
            <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#08111E] text-white px-4 py-3 flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-[0.16em] uppercase">
                View Garment Details
              </span>
              <ArrowUpRightIcon size={14} />
            </div>
          </div>

          {/* Clean editorial metadata */}
          <div className="pt-4 flex flex-col flex-1 justify-between gap-3">
            <div>
              <div className="flex items-start justify-between gap-4">
                <h3
                  className={`font-display font-medium text-[#111418] tracking-[-0.015em] group-hover:text-[#1A3B66] transition-colors ${
                    variant === 'wide-pair'
                      ? 'text-[19px] sm:text-[21px] leading-snug'
                      : 'text-[16px] sm:text-[17px] leading-snug'
                  }`}
                >
                  {product.name}
                </h3>
                <span className="font-mono text-[13px] sm:text-[14px] text-[#111418] tabular-nums shrink-0 pt-0.5">
                  €{product.price}
                </span>
              </div>

              <p className="mt-1 text-[13px] text-[#66707D] leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            <div className="pt-2.5 border-t border-[#E4E9EF] flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#56606C] truncate">
                {product.materialTag}
              </span>
              <span
                className="inline-flex items-center gap-1 shrink-0"
                title={product.colorName}
                aria-label={`Colorway: ${product.colorName}`}
              >
                <span
                  className="w-2.5 h-2.5 border border-black/15"
                  style={{ backgroundColor: product.colorHex }}
                />
                {product.secondaryHex && (
                  <span
                    className="w-2.5 h-2.5 border border-black/15"
                    style={{ backgroundColor: product.secondaryHex }}
                  />
                )}
              </span>
            </div>
          </div>
        </button>
      </article>
    </Reveal>
  );
}

export function FeaturedCollection({
  activeCategory,
  onSelectCategory,
  onInspectProduct,
}: FeaturedCollectionProps) {
  const filtered = filterProductsByCategory(PRODUCTS, activeCategory);
  const longSleeves = PRODUCTS.filter((p) => p.subcategory === 'Long Sleeves');
  const graphicTees = PRODUCTS.filter((p) => p.subcategory === 'Graphic Tees');
  const isAll = activeCategory === 'All';

  const gridClass =
    filtered.length === 2
      ? 'grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8'
      : filtered.length === 3
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-y-12';

  const tileVariant: ProductTileProps['variant'] =
    filtered.length === 2
      ? 'wide-pair'
      : filtered.length === 3
        ? 'standard'
        : 'compact';

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="bg-[#F7F9FB] text-[#111418] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section header + crisp architectural filter tabs */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#D9DFE6]">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#66707D] mb-3 flex items-center gap-3">
                <span className="inline-block w-5 h-px bg-[#0052CC]" />
                01 / Featured Collection
              </p>
              <h2
                id="collection-heading"
                className="font-display font-medium text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.04] tracking-[-0.028em] text-[#111418]"
              >
                Graphic Tees &amp; Long Sleeves
              </h2>
              <p className="mt-3 text-[14px] sm:text-[15px] text-[#4E5661] leading-relaxed max-w-md">
                Ten original Powder Hound Apparel prints on heavyweight garment-dyed cotton and soft-washed tri-blend tees.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter merch by category"
              className="flex flex-wrap items-center lg:justify-end gap-x-6 gap-y-2.5"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(category)}
                    className={`pb-2 text-[12px] tracking-[0.12em] uppercase font-medium transition-colors border-b-2 cursor-pointer ${
                      active
                        ? 'text-[#111418] border-[#0052CC]'
                        : 'text-[#66707D] border-transparent hover:text-[#111418]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Balanced editorial rhythm when viewing All: 2 heavyweight long sleeves + 4x2 tri-blend tees */}
        {isAll ? (
          <div className="mt-12 space-y-16 lg:space-y-20">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D]">
                  Heavyweight Long Sleeves · 6.1 oz Cotton
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#66707D]">
                  {String(longSleeves.length).padStart(2, '0')} Pieces
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {longSleeves.map((product, i) => (
                  <ProductTile
                    key={product.id}
                    product={product}
                    variant="wide-pair"
                    onInspect={onInspectProduct}
                    delayMs={i * 70}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D]">
                  Tri-Blend Graphic Tees · 4.5 oz Jersey
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#66707D]">
                  {String(graphicTees.length).padStart(2, '0')} Pieces
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-y-12">
                {graphicTees.map((product, i) => (
                  <ProductTile
                    key={product.id}
                    product={product}
                    variant="compact"
                    onInspect={onInspectProduct}
                    delayMs={(i % 4) * 55}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D]">
                {activeCategory}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#66707D]">
                {String(filtered.length).padStart(2, '0')} Pieces
              </span>
            </div>
            <div className={`grid ${gridClass}`}>
              {filtered.map((product, i) => (
                <ProductTile
                  key={product.id}
                  product={product}
                  variant={tileVariant}
                  onInspect={onInspectProduct}
                  delayMs={(i % 4) * 55}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
