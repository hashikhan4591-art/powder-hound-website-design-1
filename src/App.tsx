import { useCallback, useState } from 'react';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { CategoryCollections } from './components/CategoryCollections';
import { FeaturedCollection } from './components/FeaturedCollection';
import { Footer } from './components/Footer';
import { HeroSkierExperience } from './components/HeroSkierExperience';
import { LifestyleCampaign } from './components/LifestyleCampaign';
import { Navbar } from './components/Navbar';
import { ProductDrawer } from './components/ProductDrawer';
import { ProductHighlights } from './components/ProductHighlights';
import { SkiingExperience } from './components/SkiingExperience';
import type { Product, ProductCategory } from './data/catalog';

const CREDENTIALS = [
  { metric: '10 Designs', label: 'Original AW26 Merch Drop' },
  { metric: '6.1 oz Cotton', label: 'Garment-Dyed Long Sleeves' },
  { metric: '4.5 oz Tri-Blend', label: 'Ultra-Soft Graphic Tees' },
  { metric: 'S – XXL', label: 'Pre-Shrunk Unisex Fit' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCategoryJump = useCallback(
    (category: ProductCategory) => {
      setActiveCategory(category);
      scrollToSection('collection');
    },
    [scrollToSection]
  );

  const handleAddToBag = useCallback((product: Product, size: string) => {
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  }, []);

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const defaultIdx =
        product.sizes.length >= 3 ? Math.floor(product.sizes.length / 2) : 0;
      const defaultSize = product.sizes[defaultIdx] ?? product.sizes[0];
      handleAddToBag(product, defaultSize);
      setBagOpen(true);
    },
    [handleAddToBag]
  );

  const handleUpdateQuantity = useCallback(
    (productId: string, size: string, delta: number) => {
      setBagItems((prev) =>
        prev
          .map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveItem = useCallback((productId: string, size: string) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  }, []);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#111418]">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        {/* A. Hero section with scroll-driven alpine skier descent & backflip */}
        <HeroSkierExperience
          onExploreCollection={() => scrollToSection('collection')}
        />

        {/* Quiet architectural credentials strip bridging snow horizon & catalog */}
        <div className="bg-[#F7F9FB] border-b border-[#D9DFE6]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-[#D9DFE6]">
              {CREDENTIALS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`px-4 sm:px-6 py-5 sm:py-6 flex flex-col gap-1 border-r border-[#D9DFE6] ${
                    idx < 2 ? 'border-b lg:border-b-0' : ''
                  }`}
                >
                  <span className="font-mono text-[13px] sm:text-[15px] font-medium text-[#111418] tracking-[0.04em]">
                    {item.metric}
                  </span>
                  <span className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.16em] uppercase text-[#66707D]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* B. Featured collection */}
        <FeaturedCollection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onInspectProduct={setInspectedProduct}
        />

        {/* C. The skiing experience */}
        <SkiingExperience />

        {/* D. Product highlights */}
        <ProductHighlights
          onInspectProduct={setInspectedProduct}
          onQuickAdd={handleQuickAdd}
        />

        {/* E. Ski lifestyle campaign */}
        <LifestyleCampaign />

        {/* F. Additional collections & dispatch */}
        <CategoryCollections
          onSelectCategory={handleCategoryJump}
          onInspectProduct={setInspectedProduct}
        />
      </main>

      {/* G. Footer */}
      <Footer
        onSelectCategory={handleCategoryJump}
        onNavigate={scrollToSection}
      />

      {/* Interactive frontend-only specification & kit bag drawers */}
      <ProductDrawer
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveItem}
        onClear={() => setBagItems([])}
      />
    </div>
  );
}
