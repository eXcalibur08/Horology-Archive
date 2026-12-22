import { Minus, Plus, Trash2, X } from 'lucide-react';
import { WatchStudy } from '../data/homepageCatalog';
import { ResilientImage } from './ResilientImage';

export interface BagItem {
  study: WatchStudy;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: BagDrawerProps) {
  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#101112] text-[#F4F1EA] h-full flex flex-col justify-between border-l border-[#F4F1EA]/12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#F4F1EA]/10">
          <div>
            <h2
              id="bag-drawer-title"
              className="font-display text-2xl font-medium tracking-tight"
            >
              Archive Bag
            </h2>
            <p className="text-xs font-mono text-[#F4F1EA]/60 tabular-nums">
              {totalCount} {totalCount === 1 ? 'selected study' : 'selected studies'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#F4F1EA]/70 hover:text-[#F4F1EA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <p className="font-display text-2xl text-[#F4F1EA]/90">
                Your archive bag is empty.
              </p>
              <p className="text-sm text-[#F4F1EA]/60 max-w-xs leading-relaxed">
                Select any Everyday or Statement study from the homepage collection to preview how purchase selection behaves.
              </p>
              <a
                href="#collections"
                onClick={onClose}
                className="min-h-[44px] inline-flex items-center px-5 py-2.5 border border-[#B6A17C] text-xs font-mono tracking-wider text-[#B6A17C] hover:bg-[#B6A17C] hover:text-[#101112] transition-colors"
              >
                Browse Collection Studies
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#F4F1EA]/10">
              {items.map(({ study, quantity }) => (
                <li key={study.id} className="py-5 flex gap-4">
                  <div className="w-20 h-20 bg-[#202225] shrink-0 overflow-hidden">
                    <ResilientImage
                      src={study.imageUrl}
                      alt={study.imageAlt}
                      fallbackTitle={study.toneName}
                      fallbackAccent={study.swatchHex}
                      theme="dark"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-mono text-[#B6A17C]">
                          {study.referenceCode} · {study.expression}
                        </p>
                        <h3 className="font-display text-xl text-[#F4F1EA] truncate">
                          {study.toneName}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(study.id)}
                        aria-label={`Remove ${study.toneName}`}
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#F4F1EA]/50 hover:text-[#F4F1EA] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-mono text-[#F4F1EA]/55 mt-1">
                      {study.pricingLabel}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="inline-flex items-center border border-[#F4F1EA]/20">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(study.id, -1)}
                          aria-label={`Decrease quantity for ${study.toneName}`}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center hover:bg-[#F4F1EA]/10 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(study.id, 1)}
                          aria-label={`Increase quantity for ${study.toneName}`}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center hover:bg-[#F4F1EA]/10 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-6 py-5 border-t border-[#F4F1EA]/10 bg-[#151719] space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#F4F1EA]/70">
            <span>Checkout & Shipping</span>
            <span>Pending Sales Model</span>
          </div>
          <p className="text-xs text-[#F4F1EA]/55 leading-relaxed">
            Full cart totals, direct checkout or retailer routing, and delivery estimates will be wired once pricing and sales channel details are confirmed.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] px-5 py-2.5 bg-[#B6A17C] text-[#101112] hover:bg-[#F4F1EA] transition-colors text-xs font-mono tracking-wider cursor-pointer"
          >
            Continue Reviewing Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
