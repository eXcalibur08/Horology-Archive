import { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { PageRoute, PHILOSOPHY_CHAPTERS } from '../data/homepageCatalog';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface OurStoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Proportion Before Ornament',
    description:
      'Every case begins with lug-to-lug ergonomics and wrist balance so a piece wears comfortably across hours of real life.',
  },
  {
    step: '02',
    title: 'Surface & Light Contrast',
    description:
      'Brushed steel flanks, chamfered edges, and deep mineral or guilloché dials are tested under both daylight and low evening light.',
  },
  {
    step: '03',
    title: 'Built to Mark What’s Next',
    description:
      'No pretentious gatekeeping—our timepieces exist to celebrate personal milestones and invite you deeper into horology.',
  },
];

export function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  const [activeChapter, setActiveChapter] = useState(
    PHILOSOPHY_CHAPTERS[0].number,
  );

  return (
    <div className="animate-page-enter">
      {/* Obsidian Story Header + Macro Craftsmanship Showcase */}
      <section className="bg-[#101112] text-[#F4F1EA] py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono tracking-[0.2em] text-[#B6A17C]">
                Our Story &amp; Craftsmanship
              </p>
              <h1
                className="font-display font-normal tracking-tight leading-[1.0]"
                style={{
                  fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)',
                  textWrap: 'balance',
                }}
              >
                Timekeeping built around personal accomplishment.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-sm lg:text-base text-[#F4F1EA]/75 leading-relaxed">
                From the curve of a brushed lug to the hand-turned texture of a
                dial, every detail is shaped to reward close inspection and
                everyday wear.
              </p>
            </div>
          </div>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 aspect-[16/10] bg-[#202225] overflow-hidden relative group">
                <div className="w-full h-full animate-ken-burns">
                  <ResilientImage
                    src="/src/assets/images/craft_movement_macro_1797406325396.jpg"
                    alt="Extreme macro view of exposed brass gear train, jewel bearings, and balance bridge"
                    fallbackTitle="Mechanical Craftsmanship"
                    fallbackAccent="#B6A17C"
                    theme="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101112]/75 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <p className="absolute bottom-5 left-6 text-xs font-mono text-[#F4F1EA]/85 tracking-wider">
                  Mechanical Architecture · Exposed Bridge &amp; Gear Train Study
                </p>
              </div>

              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 bg-[#202225] overflow-hidden relative group">
                  <ResilientImage
                    src="/src/assets/images/hero_obsidian_crown_1797406322401.jpg"
                    alt="Architectural brushed steel case and grooved crown"
                    fallbackTitle="Case & Crown Chamfer"
                    fallbackAccent="#B6A17C"
                    theme="dark"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 bg-[#202225] overflow-hidden relative group">
                  <ResilientImage
                    src="/src/assets/images/watch_emerald_statement_1797406323700.jpg"
                    alt="Earth green textured dial watch in warm brushed bronze"
                    fallbackTitle="Material & Dial Relief"
                    fallbackAccent="#1F4A3B"
                    theme="dark"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Warm Ivory Process & Craftsmanship Breakdown */}
      <section className="bg-[#F4F1EA] text-[#101112] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#101112]/12 pb-10">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-mono tracking-[0.18em] text-[#7A1F2D]">
                  Design Principles
                </p>
                <h2 className="font-display text-3xl lg:text-5xl font-normal tracking-tight">
                  Why we make watches this way
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-6">
                <p className="text-sm text-[#101112]/75 leading-relaxed">
                  Rather than repeating familiar luxury clichés, every decision
                  is measured against wearability, honest materials, and
                  long-term character.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delayMs={idx * 80}>
                <div className="p-8 bg-[#EFECE3] border border-[#101112]/10 h-full space-y-4">
                  <p className="text-xs font-mono text-[#7A1F2D] tabular-nums">
                    {stage.step}
                  </p>
                  <h3 className="font-display text-2xl font-medium">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#101112]/75 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian Interactive Philosophy Chapters */}
      <section className="bg-[#101112] text-[#F4F1EA] py-16 lg:py-24 border-t border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-mono tracking-[0.18em] text-[#B6A17C]">
              Three Pillars
            </p>
            <h2
              className="font-display text-3xl lg:text-5xl font-normal tracking-tight leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              “More than a watch. A moment in time.”
            </h2>
            <p className="text-sm text-[#F4F1EA]/70 leading-relaxed">
              Every chapter of Horology Archive balances approachability with
              serious attention to detail.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('watches')}
                className="min-h-[44px] px-6 py-3 bg-[#B6A17C] text-[#101112] hover:bg-[#F4F1EA] transition-colors text-xs font-mono tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Browse the Watches</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#F4F1EA]/12 border-t border-b border-[#F4F1EA]/12">
            {PHILOSOPHY_CHAPTERS.map((chapter) => {
              const isOpen = activeChapter === chapter.number;
              return (
                <div key={chapter.number} className="py-6">
                  <button
                    type="button"
                    onClick={() => setActiveChapter(chapter.number)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-1.5">
                      <span className="text-xs font-mono text-[#B6A17C] tabular-nums">
                        {chapter.number}. {chapter.title}
                      </span>
                      <p className="font-display text-2xl text-[#F4F1EA]">
                        {chapter.summary}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-[#B6A17C] shrink-0 mt-1 transition-transform duration-150 ${
                        isOpen ? 'rotate-90' : 'group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-4 text-sm lg:text-base text-[#F4F1EA]/70 leading-relaxed max-w-2xl">
                      {chapter.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
