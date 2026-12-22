import { useState } from 'react';
import { ArrowLeft, Bookmark, Check, Plus } from 'lucide-react';
import { PageRoute, WatchStudy } from '../data/homepageCatalog';
import { ResilientImage } from '../components/ResilientImage';
import { BagItem } from '../components/BagDrawer';

interface WatchDetailPageProps {
  study: WatchStudy;
  isSaved: boolean;
  bagItems: BagItem[];
  onNavigate: (page: PageRoute, watchId?: string) => void;
  onToggleSave: (id: string) => void;
  onAddToBag: (study: WatchStudy) => void;
  onOpenBag: () => void;
}

export function WatchDetailPage({
  study,
  isSaved,
  bagItems,
  onNavigate,
  onToggleSave,
  onAddToBag,
  onOpenBag,
}: WatchDetailPageProps) {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [selectedStrap, setSelectedStrap] = useState(study.strapOptions[0]);

  const activeImage =
    study.galleryImages[selectedGalleryIndex] ?? study.galleryImages[0];
  const isInBag = bagItems.some((item) => item.study.id === study.id);

  return (
    <div className="animate-page-enter bg-[#F4F1EA] text-[#101112]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 lg:py-12">
        <button
          type="button"
          onClick={() => onNavigate('watches')}
          className="mb-8 min-h-[40px] inline-flex items-center gap-2 text-xs font-mono text-[#101112]/70 hover:text-[#101112] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Watches</span>
        </button>

        {/* Contiguous PDP Layout: Gallery Left, Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 7 cols: Sticky Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full bg-[#E7E2D6] overflow-hidden border border-[#101112]/10">
              <ResilientImage
                src={activeImage?.src}
                alt={activeImage?.alt ?? study.imageAlt}
                fallbackTitle={`${study.toneName} · ${activeImage?.label ?? ''}`}
                fallbackAccent={study.swatchHex}
                theme={study.surfaceTheme}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {study.galleryImages.map((img, idx) => {
                const isSelected = idx === selectedGalleryIndex;
                return (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setSelectedGalleryIndex(idx)}
                    className={`p-2 text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#101112] bg-[#EFECE3]'
                        : 'border-[#101112]/12 bg-transparent hover:border-[#101112]/40'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-[#E7E2D6] overflow-hidden mb-2">
                      <ResilientImage
                        src={img.src}
                        alt={img.alt}
                        fallbackTitle={img.label}
                        fallbackAccent={study.swatchHex}
                        theme={study.surfaceTheme}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-[11px] font-mono text-[#101112]/75 truncate">
                      {img.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Purchase & Specification Module */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 pb-6 border-b border-[#101112]/12">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#101112]/65">
                <span
                  className="w-3 h-3 rounded-full border border-[#101112]/20"
                  style={{ backgroundColor: study.swatchHex }}
                  aria-hidden="true"
                />
                <span>{study.referenceCode}</span>
                <span aria-hidden="true">·</span>
                <span>{study.expression}</span>
                <span aria-hidden="true">·</span>
                <span>{study.availabilityLabel}</span>
              </div>

              <h1 className="font-display text-4xl lg:text-5xl font-normal tracking-tight">
                {study.toneName}
              </h1>

              <p className="font-mono text-sm text-[#101112]/75 tabular-nums">
                {study.pricingLabel}
              </p>

              <p className="text-sm lg:text-base text-[#101112]/80 leading-relaxed pt-2">
                {study.summary}
              </p>
            </div>

            {/* Strap Selection */}
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#101112]/65">
                Strap Pairing: <span className="text-[#101112]">{selectedStrap}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {study.strapOptions.map((strap) => (
                  <button
                    key={strap}
                    type="button"
                    onClick={() => setSelectedStrap(strap)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                      selectedStrap === strap
                        ? 'bg-[#101112] text-[#F4F1EA] border-[#101112]'
                        : 'bg-[#EFECE3] text-[#101112] border-[#101112]/15 hover:border-[#101112]'
                    }`}
                  >
                    {strap}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Purchase & Save Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(study);
                  onOpenBag();
                }}
                className="flex-1 min-h-[48px] px-6 py-3 bg-[#101112] text-[#F4F1EA] hover:bg-[#202225] transition-colors text-xs font-mono tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {isInBag ? (
                  <>
                    <Check className="w-4 h-4 text-[#B6A17C]" aria-hidden="true" />
                    <span>In Bag — Add Another</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-[#B6A17C]" aria-hidden="true" />
                    <span>Add Study to Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(study.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save study'}
                className="min-h-[48px] px-4 py-3 border border-[#101112]/25 hover:border-[#101112] inline-flex items-center gap-2 text-xs font-mono cursor-pointer"
              >
                <Bookmark
                  className={`w-4 h-4 ${isSaved ? 'fill-[#101112]' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            {/* Design Intent & Fit */}
            <div className="space-y-4 pt-4 border-t border-[#101112]/12 text-sm leading-relaxed text-[#101112]/78">
              <div>
                <h2 className="text-xs font-mono text-[#101112]/60 mb-1.5">
                  Design Intent
                </h2>
                <p>{study.designIntent}</p>
              </div>
              <div>
                <h2 className="text-xs font-mono text-[#101112]/60 mb-1.5">
                  Proportion &amp; Fit
                </h2>
                <p>{study.fitNotes}</p>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="pt-4 border-t border-[#101112]/12">
              <h2 className="text-xs font-mono text-[#101112]/60 mb-3">
                Specifications
              </h2>
              <dl className="divide-y divide-[#101112]/10 text-sm">
                {study.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-[#101112]/60">{spec.label}</dt>
                    <dd className="font-mono text-xs text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Shipping & Warranty Note */}
            <div className="p-4 bg-[#EFECE3] border border-[#101112]/10 text-xs leading-relaxed text-[#101112]/75 space-y-1">
              <p className="font-mono text-[#101112]">
                Delivery, Warranty &amp; Returns
              </p>
              <p>
                Insured dispatch timelines and multi-year mechanical coverage
                will be published ahead of launch. View our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('support')}
                  className="underline hover:text-[#7A1F2D] cursor-pointer"
                >
                  Support hub
                </button>{' '}
                for policy previews.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
