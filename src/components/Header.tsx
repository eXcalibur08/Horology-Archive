import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../data/homepageCatalog';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentPage: PageRoute;
  bagCount: number;
  onNavigate: (page: PageRoute) => void;
  onOpenBag: () => void;
}

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Watches', page: 'watches' },
  { label: 'Collections', page: 'collections' },
  { label: 'Our Story', page: 'our-story' },
  { label: 'Journal', page: 'journal' },
  { label: 'Support', page: 'support' },
];

export function Header({
  currentPage,
  bagCount,
  onNavigate,
  onOpenBag,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#101112]/95 backdrop-blur-md border-b border-[#F4F1EA]/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-3 text-[#F4F1EA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6A17C]"
        >
          <BrandMark className="w-5 h-6 text-[#B6A17C] shrink-0" />
          <span className="font-display text-xl tracking-[0.06em] font-medium">
            Horology Archive
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-normal"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'watches' && currentPage === 'watch-detail');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleSelect(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer after:absolute after:left-0 after:bottom-0 after:h-px after:bg-[#B6A17C] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6A17C] ${
                  isActive
                    ? 'text-[#F4F1EA] after:w-full'
                    : 'text-[#F4F1EA]/70 hover:text-[#F4F1EA] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="min-h-[40px] px-4 py-2 text-xs font-mono tracking-wider text-[#101112] bg-[#F4F1EA] hover:bg-[#B6A17C] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6A17C]"
          >
            Bag ({bagCount})
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#F4F1EA] hover:text-[#B6A17C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#F4F1EA]/10 bg-[#101112] px-6 py-4 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`min-h-[44px] flex items-center text-left text-sm border-b border-[#F4F1EA]/8 cursor-pointer ${
              currentPage === 'home' ? 'text-[#B6A17C]' : 'text-[#F4F1EA]/85'
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleSelect(item.page)}
                className={`min-h-[44px] flex items-center text-left text-sm border-b border-[#F4F1EA]/8 last:border-b-0 cursor-pointer ${
                  isActive ? 'text-[#B6A17C]' : 'text-[#F4F1EA]/85'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
