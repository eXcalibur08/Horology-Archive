import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  Search,
  X,
} from 'lucide-react';
import {
  ExpressionType,
  PageRoute,
  WATCH_STUDIES,
  WatchStudy,
} from '../data/homepageCatalog';
import AccordionGallery, {
  AccordionGalleryItem,
} from '../components/AccordionGallery';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { BagItem } from '../components/BagDrawer';

interface WatchesPageProps {
  initialExpression?: ExpressionType | 'All';
  savedIds: string[];
  bagItems: BagItem[];
  onNavigate: (page: PageRoute, watchId?: string) => void;
  onToggleSave: (id: string) => void;
  onAddToBag: (study: WatchStudy) => void;
  onOpenBag: () => void;
}

export function WatchesPage({
  initialExpression = 'All',
  savedIds,
  bagItems,
  onNavigate,
  onToggleSave,
  onAddToBag,
  onOpenBag,
}: WatchesPageProps) {
  const [expressionFilter, setExpressionFilter] = useState<
    'All' | ExpressionType | 'Saved'
  >(initialExpression);
  const [materialFilter, setMaterialFilter] = useState<
    'All' | 'Brushed Steel' | 'Brushed Bronze'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const filteredWatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WATCH_STUDIES.filter((study) => {
      if (expressionFilter === 'Saved' && !savedIds.includes(study.id)) {
        return false;
      }
      if (
        (expressionFilter === 'Everyday' ||
          expressionFilter === 'Art & Statement') &&
        study.expression !== expressionFilter
      ) {
        return false;
      }
      if (materialFilter !== 'All' && study.caseMaterial !== materialFilter) {
        return false;
      }
      if (q) {
        const text =
          `${study.toneName} ${study.toneSubtitle} ${study.dialColorLabel} ${study.caseMaterial} ${study.summary}`.toLowerCase();
        return text.includes(q);
      }
      return true;
    });
  }, [expressionFilter, materialFilter, savedIds, searchQuery]);

  const compareStudies = useMemo(
    () => WATCH_STUDIES.filter((s) => compareIds.includes(s.id)),
    [compareIds],
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <div className="animate-page-enter">
      {/* Obsidian Editorial Page Header + Animated AccordionGallery */}
      <section className="bg-[#101112] text-[#F4F1EA] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-12 pb-14 lg:pt-16 lg:pb-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono tracking-[0.2em] text-[#B6A17C]">
                All Watches · 5 Archive Studies
              </p>
              <h1
                className="font-display font-normal tracking-tight leading-[1.02]"
                style={{
                  fontSize: 'clamp(2.4rem, 4.5vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Browse by tone, material, and daily wearability.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
                Hover or tap any panel below to preview the five archive
                studies in motion, then click an open watch to inspect full
                specifications or compare up to three side by side.
              </p>
            </div>
          </div>

          <AccordionGallery
            items={WATCH_STUDIES.map((study) => ({
              id: study.id,
              image: study.imageUrl ?? '',
              label: `${study.toneName} · ${study.toneSubtitle}`,
              alt: study.imageAlt,
              link: `#/watch/${study.id}`,
            }))}
            defaultIndex={0}
            accentColor="#B6A17C"
            overlayColor="#101112"
            textColor="#F4F1EA"
            height={440}
            gap={10}
            radius={4}
            expandRatio={0.52}
            trigger="hover"
            onItemSelect={(item: AccordionGalleryItem) => {
              if (item.id) {
                onNavigate('watch-detail', item.id);
              }
            }}
          />
        </div>
      </section>

      {/* Warm Ivory Catalog & Filter Workspace */}
      <section className="bg-[#F4F1EA] text-[#101112] py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
          {/* Multi-Attribute Filter Bar */}
          <div className="bg-[#EFECE3] border border-[#101112]/12 p-4 lg:p-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E2D6]"
                  role="group"
                  aria-label="Filter by expression"
                >
                  {(['All', 'Everyday', 'Art & Statement', 'Saved'] as const).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setExpressionFilter(mode)}
                        className={`min-h-[38px] px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                          expressionFilter === mode
                            ? 'bg-[#101112] text-[#F4F1EA]'
                            : 'text-[#101112]/70 hover:text-[#101112]'
                        }`}
                      >
                        {mode === 'Saved' ? `Saved (${savedIds.length})` : mode}
                      </button>
                    ),
                  )}
                </div>

                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E2D6]"
                  role="group"
                  aria-label="Filter by case material"
                >
                  {(['All', 'Brushed Steel', 'Brushed Bronze'] as const).map(
                    (mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setMaterialFilter(mat)}
                        className={`min-h-[38px] px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                          materialFilter === mat
                            ? 'bg-[#101112] text-[#F4F1EA]'
                            : 'text-[#101112]/70 hover:text-[#101112]'
                        }`}
                      >
                        {mat === 'All' ? 'All Cases' : mat}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  className="w-4 h-4 text-[#101112]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search watch tone, dial, or finish..."
                  aria-label="Search watches"
                  className="w-full min-h-[42px] pl-10 pr-9 py-2 bg-white/80 border border-[#101112]/15 text-sm text-[#101112] placeholder:text-[#101112]/45 focus:outline-none focus:border-[#101112]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#101112]/50 hover:text-[#101112] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#101112]/10 text-xs font-mono text-[#101112]/65">
              <span className="tabular-nums">
                Showing {filteredWatches.length} of {WATCH_STUDIES.length}{' '}
                archive studies
              </span>

              {compareIds.length > 0 && (
                <div className="flex items-center gap-3">
                  <span className="tabular-nums">
                    {compareIds.length} selected for comparison
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCompareOpen(true)}
                    className="min-h-[34px] px-3 py-1 bg-[#101112] text-[#F4F1EA] hover:bg-[#7A1F2D] transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Compare Side by Side</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareIds([])}
                    className="underline hover:text-[#101112] cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 3-Column Watch Catalog Grid */}
          {filteredWatches.length === 0 ? (
            <div className="py-16 px-6 bg-[#EFECE3] border border-[#101112]/10 text-center space-y-4">
              <p className="font-display text-2xl">
                No watches match these filter criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setExpressionFilter('All');
                  setMaterialFilter('All');
                  setSearchQuery('');
                }}
                className="min-h-[42px] px-5 py-2 bg-[#101112] text-[#F4F1EA] text-xs font-mono cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWatches.map((study, idx) => {
                const isSaved = savedIds.includes(study.id);
                const isCompared = compareIds.includes(study.id);
                const isAdded = bagItems.some(
                  (item) => item.study.id === study.id,
                );

                return (
                  <Reveal key={study.id} delayMs={idx * 60}>
                    <article className="group h-full flex flex-col justify-between bg-[#EFECE3] border border-[#101112]/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                      <div>
                        <button
                          type="button"
                          onClick={() => onNavigate('watch-detail', study.id)}
                          className="block w-full aspect-[4/3] overflow-hidden bg-[#E7E2D6] cursor-pointer"
                        >
                          <ResilientImage
                            src={study.imageUrl}
                            alt={study.imageAlt}
                            fallbackTitle={study.toneName}
                            fallbackAccent={study.swatchHex}
                            theme={study.surfaceTheme}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>

                        <div className="p-6 space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#101112]/60">
                            <span>
                              {study.referenceCode} · {study.expression}
                            </span>
                            <span
                              className="w-3 h-3 rounded-full border border-[#101112]/20 shrink-0"
                              style={{ backgroundColor: study.swatchHex }}
                              title={study.toneSubtitle}
                            />
                          </div>

                          <h2 className="font-display text-2xl font-medium tracking-tight">
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate('watch-detail', study.id)
                              }
                              className="text-left hover:text-[#7A1F2D] transition-colors cursor-pointer"
                            >
                              {study.toneName}
                            </button>
                          </h2>

                          <p className="text-xs font-mono text-[#101112]/60">
                            {study.caseMaterial} · {study.dialColorLabel}
                          </p>

                          <p className="text-sm text-[#101112]/75 leading-relaxed">
                            {study.summary}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-4 border-t border-[#101112]/8 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCompare(study.id)}
                          className={`min-h-[38px] px-3 py-1.5 border text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            isCompared
                              ? 'bg-[#101112] text-[#F4F1EA] border-[#101112]'
                              : 'border-[#101112]/20 text-[#101112]/75 hover:border-[#101112]'
                          }`}
                        >
                          {isCompared && (
                            <Check className="w-3 h-3 text-[#B6A17C]" />
                          )}
                          <span>Compare</span>
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleSave(study.id)}
                            aria-label={
                              isSaved
                                ? `Remove ${study.toneName} from saved`
                                : `Save ${study.toneName}`
                            }
                            className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center border border-[#101112]/15 text-[#101112] hover:border-[#101112] cursor-pointer"
                          >
                            <Bookmark
                              className={`w-4 h-4 ${
                                isSaved ? 'fill-[#101112]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onAddToBag(study);
                              onOpenBag();
                            }}
                            className="min-h-[38px] px-4 py-1.5 bg-[#101112] text-[#F4F1EA] hover:bg-[#202225] text-xs font-mono whitespace-nowrap cursor-pointer"
                          >
                            {isAdded ? 'In Bag +' : 'Select'}
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Side-by-Side Comparison Modal (Wireframe Table Layout) */}
      {isCompareOpen && compareStudies.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Compare watches side by side"
          onClick={() => setIsCompareOpen(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F4F1EA] text-[#101112] border border-[#101112]/20 p-6 lg:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#101112]/12">
              <div>
                <p className="text-xs font-mono text-[#7A1F2D]">
                  Comparison Matrix
                </p>
                <h2 className="font-display text-3xl font-normal">
                  Side-by-Side Study Evaluation
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCompareOpen(false)}
                aria-label="Close comparison"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center hover:bg-[#E7E2D6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#101112]/15">
                    <th className="py-4 pr-4 text-xs font-mono text-[#101112]/60 w-40 align-top">
                      Attribute
                    </th>
                    {compareStudies.map((study) => (
                      <th key={study.id} className="p-4 align-top min-w-[210px]">
                        <div className="aspect-[4/3] mb-3 bg-[#E7E2D6] overflow-hidden">
                          <ResilientImage
                            src={study.imageUrl}
                            alt={study.imageAlt}
                            fallbackTitle={study.toneName}
                            fallbackAccent={study.swatchHex}
                            theme={study.surfaceTheme}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-mono text-[#101112]/60">
                          {study.referenceCode}
                        </p>
                        <p className="font-display text-xl font-medium">
                          {study.toneName}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101112]/10 text-sm">
                  <tr>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#101112]/60">
                      Expression
                    </td>
                    {compareStudies.map((s) => (
                      <td key={s.id} className="p-3.5">
                        {s.expression}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#101112]/60">
                      Dial Tone
                    </td>
                    {compareStudies.map((s) => (
                      <td key={s.id} className="p-3.5">
                        {s.dialColorLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#101112]/60">
                      Case Finish
                    </td>
                    {compareStudies.map((s) => (
                      <td key={s.id} className="p-3.5">
                        {s.caseToneLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#101112]/60">
                      Default Strap
                    </td>
                    {compareStudies.map((s) => (
                      <td key={s.id} className="p-3.5">
                        {s.strapDirection}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#101112]/60">
                      Action
                    </td>
                    {compareStudies.map((s) => (
                      <td key={s.id} className="p-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCompareOpen(false);
                            onNavigate('watch-detail', s.id);
                          }}
                          className="px-4 py-2 bg-[#101112] text-[#F4F1EA] text-xs font-mono hover:bg-[#7A1F2D] transition-colors cursor-pointer"
                        >
                          Open Full Study
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
