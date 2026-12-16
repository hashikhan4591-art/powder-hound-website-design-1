import { useEffect, useState } from 'react';
import type { Product } from '../data/catalog';
import { CheckIcon, CloseIcon } from './BrandMark';

interface ProductDrawerProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
}

export function ProductDrawer({
  product,
  onClose,
  onAddToBag,
}: ProductDrawerProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      const defaultIdx = product.sizes.length >= 3 ? Math.floor(product.sizes.length / 2) : 0;
      setSelectedSize(product.sizes[defaultIdx] ?? product.sizes[0]);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedSize || product.sizes[0]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
    >
      {/* Subtle dark backdrop */}
      <div
        className="absolute inset-0 bg-[#08111E]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Architectural slide-over panel */}
      <div className="relative z-10 w-full max-w-[540px] h-full bg-[#F7F9FB] text-[#111418] border-l border-[#D9DFE6] flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="px-6 sm:px-8 h-16 border-b border-[#D9DFE6] flex items-center justify-between shrink-0 bg-[#F7F9FB]">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#66707D]">
            {product.sku} · {product.subcategory}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#111418] hover:opacity-60 transition-opacity cursor-pointer"
            aria-label="Close product specification"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="studio-frame aspect-[4/3.6] w-full flex items-center justify-center border-b border-[#D9DFE6]">
            <img
              src={product.image}
              alt={`${product.name} in ${product.colorName}`}
              className={`w-full h-full object-contain ${product.blendWhite ? 'p-3 sm:p-5 mix-blend-multiply' : 'p-7 sm:p-10'}`}
            />
          </div>

          <div className="p-6 sm:p-8 space-y-7">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#0052CC] font-medium mb-2">
                {product.materialTag}
              </p>
              <div className="flex items-baseline justify-between gap-4">
                <h2
                  id="drawer-product-title"
                  className="font-display text-[28px] sm:text-[32px] font-medium leading-tight tracking-[-0.025em]"
                >
                  {product.name}
                </h2>
                <span className="font-mono text-[18px] tabular-nums shrink-0">
                  €{product.price}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#66707D]">{product.subtitle}</p>
              <p className="mt-4 text-[14px] leading-relaxed text-[#3B424C]">
                {product.description}
              </p>
            </div>

            {/* Colorway */}
            <div className="pt-5 border-t border-[#D9DFE6] flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D]">
                Colorway
              </span>
              <span className="inline-flex items-center gap-2.5 text-[13px] font-medium">
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-3 h-3 border border-black/15"
                    style={{ backgroundColor: product.colorHex }}
                  />
                  {product.secondaryHex && (
                    <span
                      className="w-3 h-3 border border-black/15"
                      style={{ backgroundColor: product.secondaryHex }}
                    />
                  )}
                </span>
                {product.colorName}
              </span>
            </div>

            {/* Size selector */}
            <div className="pt-5 border-t border-[#D9DFE6]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D]">
                  Select Size
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#4E5661]">
                  {selectedSize}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[54px] px-3.5 py-2.5 text-[12px] font-mono border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#08111E] text-white border-[#08111E]'
                          : 'bg-white text-[#111418] border-[#CFD6DF] hover:border-[#08111E]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Garment specifications */}
            <div className="pt-5 border-t border-[#D9DFE6]">
              <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D] mb-3">
                Garment Details
              </h3>
              <dl className="divide-y divide-[#E4E9EF] border-y border-[#E4E9EF]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-center justify-between gap-4 text-[13px]"
                  >
                    <dt className="text-[#5B6470]">{spec.label}</dt>
                    <dd className="font-medium text-[#111418] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Fabric & print highlights */}
            <div className="pt-2">
              <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#66707D] mb-3">
                Fabric &amp; Print Notes
              </h3>
              <ul className="space-y-2">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="text-[13px] text-[#3B424C] leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-[#1A3B66] mt-2 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky action footer */}
        <div className="p-6 sm:px-8 border-t border-[#D9DFE6] bg-white shrink-0">
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-4 px-6 text-[12px] font-medium tracking-[0.18em] uppercase flex items-center justify-center gap-2.5 transition-colors cursor-pointer ${
              added
                ? 'bg-[#1A3B66] text-white'
                : 'bg-[#08111E] text-white hover:bg-[#1A3B66]'
            }`}
          >
            {added ? (
              <>
                <CheckIcon size={14} />
                Added to Bag
              </>
            ) : (
              <>
                Add to Bag — €{product.price}
              </>
            )}
          </button>
          <p className="mt-2.5 text-center font-mono text-[10px] tracking-[0.12em] uppercase text-[#7A8491]">
            Visual Catalog Preview · No Checkout Processed
          </p>
        </div>
      </div>
    </div>
  );
}
