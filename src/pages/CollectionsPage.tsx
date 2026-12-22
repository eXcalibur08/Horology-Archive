import { ArrowRight } from 'lucide-react';
import { PageRoute, WATCH_STUDIES } from '../data/homepageCatalog';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface CollectionsPageProps {
  onNavigate: (page: PageRoute, watchId?: string) => void;
  onBrowseExpression: (expression: 'Everyday' | 'Art & Statement') => void;
}

export function CollectionsPage({
  onNavigate,
  onBrowseExpression,
}: CollectionsPageProps) {
  const everydayPieces = WATCH_STUDIES.filter(
    (s) => s.expression === 'Everyday',
  );
  const statementPieces = WATCH_STUDIES.filter(
    (s) => s.expression === 'Art & Statement',
  );

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="bg-[#101112] text-[#F4F1EA] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono tracking-[0.2em] text-[#B6A17C]">
              Collections Architecture
            </p>
            <h1
              className="font-display font-normal tracking-tight leading-[1.0]"
              style={{
                fontSize: 'clamp(2.5rem, 4.6vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              One shared design grammar, expressed in two rhythms.
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
              The Everyday Collection lives on calm light surfaces built around
              comfort and legibility. The Art &amp; Statement Collection steps
              into dark nocturnal rooms where textured dials and faceted cases
              command focus.
            </p>
          </div>
        </div>
      </section>

      {/* Light Expression: Everyday Collection */}
      <section className="bg-[#F4F1EA] text-[#101112] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#101112]/12 pb-8">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono tracking-[0.18em] text-[#1F4A3B]">
                  Expression 01 · Light Canvas
                </p>
                <h2 className="font-display text-4xl font-normal">
                  The Everyday Collection
                </h2>
                <p className="text-sm text-[#101112]/75 leading-relaxed">
                  Quiet, versatile, and proportioned for daily comfort. Designed
                  for the hours between milestones.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBrowseExpression('Everyday')}
                className="min-h-[42px] px-5 py-2.5 bg-[#101112] text-[#F4F1EA] hover:bg-[#202225] text-xs font-mono inline-flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Filter Everyday Watches</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {everydayPieces.map((piece, idx) => (
              <Reveal key={piece.id} delayMs={idx * 70}>
                <article className="bg-[#EFECE3] border border-[#101112]/10 flex flex-col justify-between h-full">
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('watch-detail', piece.id)}
                      className="w-full aspect-[4/3] overflow-hidden bg-[#E7E2D6] cursor-pointer block"
                    >
                      <ResilientImage
                        src={piece.imageUrl}
                        alt={piece.imageAlt}
                        fallbackTitle={piece.toneName}
                        fallbackAccent={piece.swatchHex}
                        theme="light"
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>
                    <div className="p-6 space-y-2.5">
                      <p className="text-xs font-mono text-[#101112]/60">
                        {piece.referenceCode} · {piece.toneSubtitle}
                      </p>
                      <h3 className="font-display text-2xl font-medium">
                        {piece.toneName}
                      </h3>
                      <p className="text-sm text-[#101112]/75 leading-relaxed">
                        {piece.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onNavigate('watch-detail', piece.id)}
                      className="text-xs font-mono text-[#101112] hover:text-[#7A1F2D] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Inspect Study</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Expression: Art & Statement Collection */}
      <section className="bg-[#101112] text-[#F4F1EA] py-16 lg:py-24 border-t border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F4F1EA]/12 pb-8">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono tracking-[0.18em] text-[#B6A17C]">
                  Expression 02 · Obsidian Canvas
                </p>
                <h2 className="font-display text-4xl font-normal">
                  The Art &amp; Statement Collection
                </h2>
                <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
                  Expressive mineral textures, radial guilloché turning, and
                  open-aperture movement studies presented as sculptural objects.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBrowseExpression('Art & Statement')}
                className="min-h-[42px] px-5 py-2.5 bg-[#B6A17C] text-[#101112] hover:bg-[#F4F1EA] text-xs font-mono inline-flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Filter Statement Watches</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="space-y-10">
            {statementPieces.map((piece, idx) => (
              <Reveal key={piece.id} delayMs={idx * 90}>
                <article
                  className={`grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#F4F1EA]/12 bg-[#17181A]`}
                >
                  <div
                    className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <ResilientImage
                      src={piece.imageUrl}
                      alt={piece.imageAlt}
                      fallbackTitle={piece.toneName}
                      fallbackAccent={piece.swatchHex}
                      theme="dark"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 text-xs font-mono text-[#B6A17C]">
                        <span
                          className="w-3 h-3 rounded-full border border-white/25"
                          style={{ backgroundColor: piece.swatchHex }}
                          aria-hidden="true"
                        />
                        <span>
                          {piece.referenceCode} · {piece.toneSubtitle}
                        </span>
                      </div>
                      <h3 className="font-display text-3xl lg:text-4xl font-normal">
                        {piece.toneName}
                      </h3>
                      <p className="text-sm lg:text-base text-[#F4F1EA]/80 leading-relaxed">
                        {piece.designIntent}
                      </p>
                      <p className="text-sm text-[#F4F1EA]/60 leading-relaxed">
                        {piece.fitNotes}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('watch-detail', piece.id)}
                        className="min-h-[42px] px-5 py-2.5 bg-[#F4F1EA] text-[#101112] hover:bg-[#B6A17C] text-xs font-mono transition-colors cursor-pointer"
                      >
                        Open Watch Details
                      </button>
                      <span className="text-xs font-mono text-[#F4F1EA]/55">
                        {piece.caseToneLabel}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
