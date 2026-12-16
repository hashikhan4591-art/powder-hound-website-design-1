import { useEffect, useState } from 'react';
import { BagIcon, BrandMark, CloseIcon, MenuIcon } from './BrandMark';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Collection', target: 'collection' },
  { label: 'Experience', target: 'experience' },
  { label: 'Highlights', target: 'highlights' },
  { label: 'Campaign', target: 'campaign' },
  { label: 'Edits', target: 'edits' },
];

export function Navbar({ bagCount, onOpenBag, onNavigate }: NavbarProps) {
  const [mode, setMode] = useState<'top' | 'hero' | 'light'>('top');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('top');
      const heroBottom = heroEl ? heroEl.offsetHeight - window.innerHeight * 0.08 : window.innerHeight;
      if (window.scrollY >= heroBottom) {
        setMode('light');
      } else if (window.scrollY > 40) {
        setMode('hero');
      } else {
        setMode('top');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrolled = mode === 'light';

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLink = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          mode === 'light'
            ? 'bg-[#F7F9FB]/95 backdrop-blur-md text-[#111418] border-b border-[#D9DFE6]'
            : mode === 'hero'
              ? 'bg-[#08111E]/38 backdrop-blur-md text-white border-b border-white/12'
              : 'bg-transparent text-white border-b border-white/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Wordmark + architectural ridge mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLink('top');
            }}
            className="inline-flex items-center gap-3 shrink-0 group"
            aria-label="Powder Hound home"
          >
            <BrandMark className="w-6 h-4 transition-opacity group-hover:opacity-75" />
            <span className="font-display font-semibold text-[13px] sm:text-[14px] tracking-[0.22em] uppercase">
              Powder Hound
            </span>
          </a>

          {/* Centered minimal navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.target);
                }}
                className={`text-[12px] tracking-[0.14em] uppercase font-medium transition-opacity hover:opacity-65 ${
                  scrolled ? 'text-[#111418]' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-5">
            <span
              className={`hidden md:inline font-mono text-[10px] tracking-[0.18em] uppercase ${
                scrolled ? 'text-[#66707D]' : 'text-white/60'
              }`}
            >
              EUR €
            </span>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase font-medium hover:opacity-70 transition-opacity cursor-pointer"
              aria-label={`Open shopping bag, ${bagCount} items`}
            >
              <BagIcon size={17} />
              <span className="font-mono text-[11px]">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center p-1 hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open menu"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen midnight-navy mobile navigation drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#08111E] text-white flex flex-col justify-between px-6 sm:px-10 py-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-white/12 pb-5">
            <span className="inline-flex items-center gap-3">
              <BrandMark className="w-6 h-4" />
              <span className="font-display font-semibold text-[13px] tracking-[0.22em] uppercase">
                Powder Hound
              </span>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="p-1 text-white/85 hover:text-white cursor-pointer"
              aria-label="Close menu"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-white/10 my-auto">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.target);
                }}
                className="py-5 flex items-baseline justify-between group"
              >
                <span className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] group-hover:translate-x-2 transition-transform">
                  {link.label}
                </span>
                <span className="font-mono text-[11px] tracking-[0.18em] text-white/45">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-white/12 pt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-white/55">
            <span>Powder Hound Apparel</span>
            <span>AW26 Merch Drop</span>
          </div>
        </div>
      )}
    </>
  );
}
