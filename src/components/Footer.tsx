import { PageRoute } from '../data/homepageCatalog';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#101112] text-[#F4F1EA] border-t border-[#F4F1EA]/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F4F1EA]/10">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 cursor-pointer text-left"
            >
              <BrandMark className="w-5 h-6 text-[#B6A17C]" />
              <span className="font-display text-xl tracking-[0.06em]">
                Horology Archive
              </span>
            </button>
            <p className="text-sm text-[#F4F1EA]/65 max-w-sm leading-relaxed">
              A Watch for What’s Next. Crafted around personal milestones,
              everyday wearability, and expressive mechanical detail.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#B6A17C]">Explore</p>
              <ul className="space-y-2 text-[#F4F1EA]/70">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('watches')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Watches
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('collections')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Collections
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('our-story')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Our Story
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono text-[#B6A17C]">Editorial</p>
              <ul className="space-y-2 text-[#F4F1EA]/70">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('journal')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Journal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('collections')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Tone Studies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('our-story')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Craftsmanship
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono text-[#B6A17C]">Client Care</p>
              <ul className="space-y-2 text-[#F4F1EA]/70">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Shipping &amp; Returns
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Warranty Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Contact Atelier
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#F4F1EA]/50">
          <p>© 2026 Horology Archive. All Rights Reserved.</p>
          <p>Discover · Explore · Own</p>
        </div>
      </div>
    </footer>
  );
}
