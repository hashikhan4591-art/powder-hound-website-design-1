import { useEffect } from 'react';
import type { Product } from '../data/catalog';
import { CloseIcon } from './BrandMark';

export interface BagItem {
  product: Product;
  size: string;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onClear: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemove,
  onClear,
}: BagDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="absolute inset-0 bg-[#08111E]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[440px] h-full bg-[#F7F9FB] text-[#111418] border-l border-[#D9DFE6] flex flex-col">
        <div className="px-6 h-16 border-b border-[#D9DFE6] flex items-center justify-between shrink-0">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#111418]">
            Bag ({totalCount})
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:opacity-60 transition-opacity cursor-pointer"
            aria-label="Close shopping bag"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-display text-[22px] font-medium tracking-[-0.015em] text-[#111418]">
                Your bag is empty.
              </p>
              <p className="mt-2 text-[13px] text-[#66707D] max-w-[260px] leading-relaxed">
                Select any graphic tee or long sleeve from the collection to save your picks for this session.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 border border-[#111418] px-6 py-3 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#08111E] hover:text-white transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#D9DFE6]">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="py-5 flex gap-4"
                >
                  <div className="studio-frame w-20 h-24 shrink-0 border border-[#E2E7ED] flex items-center justify-center">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className={`w-full h-full object-contain ${item.product.blendWhite ? 'p-1 mix-blend-multiply' : 'p-1.5'}`}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-[15px] font-medium text-[#111418] leading-snug truncate">
                          {item.product.name}
                        </h3>
                        <span className="font-mono text-[13px] tabular-nums shrink-0">
                          €{item.product.price * item.quantity}
                        </span>
                      </div>
                      <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#66707D] mt-1">
                        {item.product.colorName} · Size {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#CFD6DF] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.size, -1)
                          }
                          className="w-7 h-7 text-[13px] hover:bg-[#EEF1F5] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-mono text-[11px]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.size, 1)
                          }
                          className="w-7 h-7 text-[13px] hover:bg-[#EEF1F5] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.product.id, item.size)}
                        className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#66707D] hover:text-[#111418] transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#D9DFE6] bg-white space-y-4 shrink-0">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#66707D]">
                Estimated Subtotal
              </span>
              <span className="font-display text-[22px] font-medium tabular-nums text-[#111418]">
                €{subtotal.toLocaleString('en-US')}
              </span>
            </div>
            <p className="text-[12px] text-[#5F6875] leading-relaxed">
              This is a frontend-only design showcase. Items are stored locally in memory for this browser session without payment processing.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#08111E] text-white py-3.5 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#1A3B66] transition-colors cursor-pointer"
              >
                Continue Viewing
              </button>
              <button
                type="button"
                onClick={onClear}
                className="px-4 border border-[#CFD6DF] text-[#4E5661] text-[10px] font-mono tracking-[0.14em] uppercase hover:border-[#111418] hover:text-[#111418] transition-colors cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
