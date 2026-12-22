import { FormEvent, useState } from 'react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import {
  JOURNAL_NOTES,
  PageRoute,
  PHILOSOPHY_CHAPTERS,
  WATCH_STUDIES,
} from '../data/homepageCatalog';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageRoute, watchId?: string) => void;
  onBrowseExpression: (expression: 'Everyday' | 'Art & Statement') => void;
}

export function HomePage({ onNavigate, onBrowseExpression }: HomePageProps) {
  const [activeToneId, setActiveToneId] = useState<string>(WATCH_STUDIES[0].id);
  const [registryEmail, setRegistryEmail] = useState('');
  const [registryInterest, setRegistryInterest] = useState<
    'Everyday' | 'Art & Statement' | 'Both'
  >('Both');
  const [registrySubmitted, setRegistrySubmitted] = useState(false);
  const [registryError, setRegistryError] = useState('');

  const activeTone =
    WATCH_STUDIES.find((s) => s.id === activeToneId) ?? WATCH_STUDIES[0];

  const handleRegistrySubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = registryEmail.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setRegistryError('Please enter a valid email address.');
      return;
    }
    setRegistryError('');
    setRegistrySubmitted(true);
  };

  return (
    <div className="animate-page-enter">
      {/* 1. OBSIDIAN BRAND HERO — Point of View First, Never a Store Grid */}
      <section className="bg-[#101112] text-[#F4F1EA] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-12 pb-14 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
              <div className="space-y-6">
                <p className="text-xs font-mono tracking-[0.22em] text-[#B6A17C]">
                  Discover · Explore · Own
                </p>

                <h1
                  className="font-display font-normal tracking-tight text-[#F4F1EA] leading-[0.96]"
                  style={{
                    fontSize: 'clamp(2.85rem, 5.2vw, 4.75rem)',
                    textWrap: 'balance',
                  }}
                >
                  A Watch for{' '}
                  <span className="italic text-[#B6A17C]">What’s Next.</span>
                </h1>

                <p className="text-base lg:text-lg leading-relaxed text-[#F4F1EA]/75 max-w-md">
                  Crafted for dreamers, built for achievers. Timepieces
                  conceived to honor personal milestones and live effortlessly on
                  your wrist every day.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-[#F4F1EA]/12 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="min-h-[46px] px-7 py-3 bg-[#F4F1EA] text-[#101112] hover:bg-[#B6A17C] transition-colors duration-150 text-xs font-mono tracking-wider inline-flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('our-story')}
                  className="min-h-[46px] inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#F4F1EA]/80 hover:text-[#B6A17C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read Our Story</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[540px]">
              <div className="relative h-full w-full overflow-hidden rounded-tl-[96px] lg:rounded-tl-[210px] bg-[#202225]">
                <div className="w-full h-full animate-ken-burns">
                  <ResilientImage
                    src="/src/assets/images/hero_obsidian_crown_1797406322401.jpg"
                    alt="Macro study of a brushed steel mechanical watch case and sculpted crown resting on dark obsidian stone"
                    fallbackTitle="Horology Archive — Crown Architecture"
                    fallbackAccent="#B6A17C"
                    theme="dark"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div
                  className="absolute inset-y-0 w-40 bg-gradient-to-r from-transparent via-[#F4F1EA]/15 to-transparent pointer-events-none animate-shimmer-sweep"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#101112]/80 via-[#101112]/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                  <p className="text-xs font-mono text-[#F4F1EA]/85 tracking-wider">
                    <span>Horology Archive</span>
                    <span className="mx-2 text-[#B6A17C]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#F4F1EA]/65">
                      Architectural Timekeeping
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('watches')}
                    className="min-h-[40px] px-4 py-2 bg-[#101112]/85 backdrop-blur-xs border border-[#F4F1EA]/20 text-xs font-mono text-[#F4F1EA] hover:border-[#B6A17C] hover:text-[#B6A17C] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Enter Watch Catalog
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Quiet Brand Pillars */}
          <Reveal delayMs={80}>
            <div className="mt-14 pt-8 border-t border-[#F4F1EA]/12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-[#B6A17C] tabular-nums">
                  01 · Accomplishment
                </p>
                <p className="text-sm text-[#F4F1EA]/80 leading-relaxed">
                  Built to mark meaningful chapters without relying on status
                  gatekeeping.
                </p>
              </div>
              <div className="space-y-1.5 md:border-l md:border-[#F4F1EA]/10 md:pl-8">
                <p className="text-xs font-mono text-[#B6A17C] tabular-nums">
                  02 · Approachability
                </p>
                <p className="text-sm text-[#F4F1EA]/80 leading-relaxed">
                  Organized by fit, dial tone, and wearability—never divided by
                  gender silos.
                </p>
              </div>
              <div className="space-y-1.5 md:border-l md:border-[#F4F1EA]/10 md:pl-8">
                <p className="text-xs font-mono text-[#B6A17C] tabular-nums">
                  03 · Horological Artistry
                </p>
                <p className="text-sm text-[#F4F1EA]/80 leading-relaxed">
                  Tactile metals, sculpted lugs, and expressive dials crafted for
                  close inspection.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. WARM IVORY BRAND MANIFESTO & DUAL-EXPRESSION DIPTYCH */}
      <section className="bg-[#F4F1EA] text-[#101112] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          {/* Editorial Brand Statement */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-[#101112]/12 pb-12">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-mono tracking-[0.18em] text-[#7A1F2D]">
                  Our Point of View
                </p>
                <h2
                  className="font-display font-normal tracking-tight text-[#101112] leading-[1.02]"
                  style={{
                    fontSize: 'clamp(2.2rem, 4vw, 3.6rem)',
                    textWrap: 'balance',
                  }}
                >
                  A watch should feel invited into your life—not locked behind
                  a glass vitrine.
                </h2>
              </div>

              <div className="lg:col-span-5 lg:pl-6 space-y-5">
                <p className="text-sm lg:text-base leading-relaxed text-[#101112]/75">
                  Whether marking a first career milestone or adding an
                  expressive piece to a personal archive, our collections balance
                  everyday practicality with quiet sculptural detail.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('our-story')}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#101112] hover:text-[#7A1F2D] transition-colors cursor-pointer"
                >
                  <span>Read Our Philosophy</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Editorial Diptych: Two Complementary Expressions (NOT a store catalog grid) */}
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Everyday Expression Card */}
              <article className="lg:col-span-6 bg-[#EFECE3] border border-[#101112]/10 flex flex-col justify-between group overflow-hidden">
                <div className="aspect-[16/10] bg-[#E7E2D6] overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/watch_everyday_ivory_1797406322217.jpg"
                    alt="Everyday Elegance ivory dial watch resting on honed travertine stone"
                    fallbackTitle="Everyday Collection"
                    fallbackAccent="#B6A17C"
                    theme="light"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-8 lg:p-10 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs font-mono text-[#1F4A3B]">
                      Expression 01 · Everyday Collection
                    </p>
                    <h3 className="font-display text-3xl lg:text-4xl font-normal">
                      Quiet clarity for daily wear.
                    </h3>
                    <p className="text-sm text-[#101112]/75 leading-relaxed">
                      Restrained dials, legible baton indices, and balanced case
                      proportions engineered for comfort from morning desk hours
                      to late evenings.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onBrowseExpression('Everyday')}
                      className="min-h-[42px] px-5 py-2.5 bg-[#101112] text-[#F4F1EA] hover:bg-[#1F4A3B] transition-colors text-xs font-mono inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Explore Everyday Watches</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Art & Statement Expression Card */}
              <article className="lg:col-span-6 bg-[#101112] text-[#F4F1EA] border border-[#101112] flex flex-col justify-between group overflow-hidden">
                <div className="aspect-[16/10] bg-[#202225] overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/watch_scarlet_artistry_1797406322142.jpg"
                    alt="Faceted brushed steel watch with burgundy radial guilloché dial on dark velvet"
                    fallbackTitle="Art & Statement Collection"
                    fallbackAccent="#7A1F2D"
                    theme="dark"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-8 lg:p-10 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs font-mono text-[#B6A17C]">
                      Expression 02 · Art &amp; Statement Collection
                    </p>
                    <h3 className="font-display text-3xl lg:text-4xl font-normal">
                      Sculptural form &amp; expressive dials.
                    </h3>
                    <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
                      Faceted steel bezels, deep burgundy radial guilloché, and
                      earth-green mineral textures presented as wearable
                      horological objects.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onBrowseExpression('Art & Statement')}
                      className="min-h-[42px] px-5 py-2.5 bg-[#F4F1EA] text-[#101112] hover:bg-[#B6A17C] transition-colors text-xs font-mono inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Explore Statement Watches</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>

          {/* 5 Collection Tones Mood Strip */}
          <Reveal delayMs={80}>
            <div className="pt-8 border-t border-[#101112]/12 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#101112]/60 mb-1">
                    Five Directional Atmospheres
                  </p>
                  <h3 className="font-display text-2xl lg:text-3xl font-normal">
                    Find the tone that speaks to your style
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="text-xs font-mono text-[#101112] hover:text-[#7A1F2D] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>View Full Collections Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {WATCH_STUDIES.map((tone) => {
                  const isActive = tone.id === activeTone.id;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      onClick={() => setActiveToneId(tone.id)}
                      className={`p-4 text-left border transition-all duration-150 flex items-center gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-[#101112] text-[#F4F1EA] border-[#101112]'
                          : 'bg-[#EFECE3] text-[#101112] border-[#101112]/12 hover:border-[#101112]/40'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-full shrink-0 border border-white/25"
                        style={{ backgroundColor: tone.swatchHex }}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block font-display text-lg leading-tight truncate">
                          {tone.toneName}
                        </span>
                        <span
                          className={`block text-[11px] font-mono truncate ${
                            isActive ? 'text-[#B6A17C]' : 'text-[#101112]/60'
                          }`}
                        >
                          {tone.toneSubtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 lg:p-8 bg-[#EFECE3] border border-[#101112]/12">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-xs font-mono text-[#7A1F2D]">
                    {activeTone.toneName} · {activeTone.expression}
                  </p>
                  <p className="text-sm lg:text-base text-[#101112]/80 leading-relaxed">
                    {activeTone.designIntent}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('watch-detail', activeTone.id)}
                  className="min-h-[42px] px-5 py-2.5 border border-[#101112] text-xs font-mono text-[#101112] hover:bg-[#101112] hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open {activeTone.toneName} Study
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OBSIDIAN CRAFTSMANSHIP & OUR STORY TEASER */}
      <section className="bg-[#101112] text-[#F4F1EA] py-16 lg:py-24 border-t border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#202225]">
                  <div className="w-full h-full animate-ken-burns">
                    <ResilientImage
                      src="/src/assets/images/craft_movement_macro_1797406325396.jpg"
                      alt="Extreme macro photograph of exposed mechanical watch movement showing warm brass bridges and ruby jewel bearings"
                      fallbackTitle="Mechanical Craftsmanship Study"
                      fallbackAccent="#B6A17C"
                      theme="dark"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#101112]/80 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
                  <blockquote
                    className="font-display italic text-3xl lg:text-4xl text-[#F4F1EA] leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    “More than a watch. A moment in time.”
                  </blockquote>
                  <button
                    type="button"
                    onClick={() => onNavigate('our-story')}
                    className="min-h-[42px] px-5 py-2.5 border border-[#B6A17C]/60 text-[#B6A17C] hover:bg-[#B6A17C] hover:text-[#101112] transition-colors text-xs font-mono inline-flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <span>Explore Our Story</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between bg-[#17181A] border border-[#F4F1EA]/10 p-6 lg:p-10">
                <div className="space-y-2 mb-6">
                  <p className="text-xs font-mono tracking-[0.18em] text-[#B6A17C]">
                    Our Belief
                  </p>
                  <h2
                    className="font-display text-3xl lg:text-4xl font-normal tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Designed to be worn, examined, and kept.
                  </h2>
                </div>

                <div className="divide-y divide-[#F4F1EA]/12 flex-1">
                  {PHILOSOPHY_CHAPTERS.map((chapter) => (
                    <div key={chapter.number} className="py-4">
                      <p className="text-xs font-mono text-[#B6A17C] tabular-nums">
                        {chapter.number}. {chapter.title}
                      </p>
                      <p className="mt-1.5 text-sm text-[#F4F1EA]/80 leading-relaxed">
                        {chapter.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. IVORY JOURNAL DISPATCHES & PRIVATE LAUNCH REGISTRY */}
      <section className="bg-[#F4F1EA] text-[#101112] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          <Reveal>
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#101112]/12 pb-6">
                <div>
                  <p className="text-xs font-mono tracking-[0.18em] text-[#7A1F2D] mb-2">
                    Journal &amp; Essays
                  </p>
                  <h2 className="font-display text-3xl lg:text-4xl font-normal tracking-tight">
                    Notes from the design table
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="text-xs font-mono text-[#101112] hover:text-[#7A1F2D] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Visit Journal Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {JOURNAL_NOTES.slice(0, 3).map((note) => (
                  <article
                    key={note.index}
                    className="flex flex-col justify-between py-4 border-b border-[#101112]/12 md:border-b-0 md:border-r md:last:border-r-0 md:pr-8 md:last:pr-0"
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-mono text-[#101112]/60">
                        <span>{note.index}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{note.category}</span>
                      </p>
                      <h3 className="font-display text-2xl font-medium leading-snug text-[#101112]">
                        {note.title}
                      </h3>
                      <p className="text-sm text-[#101112]/72 leading-relaxed">
                        {note.excerpt}
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onNavigate('journal')}
                        className="min-h-[40px] inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#101112] hover:text-[#7A1F2D] transition-colors cursor-pointer"
                      >
                        <span>Read Essay</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[#101112] text-[#F4F1EA] p-8 lg:p-12 items-center">
              <div className="lg:col-span-6 space-y-3">
                <p className="text-xs font-mono tracking-[0.18em] text-[#B6A17C]">
                  Launch Registry &amp; Support
                </p>
                <h2
                  className="font-display text-3xl lg:text-4xl font-normal tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Follow the launch collection as details finalize.
                </h2>
                <p className="text-sm text-[#F4F1EA]/70 leading-relaxed max-w-lg">
                  Sizing guides, warranty coverage, and shipping terms are
                  always available on our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="underline text-[#B6A17C] hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Client Care &amp; Support
                  </button>{' '}
                  page.
                </p>
              </div>

              <div className="lg:col-span-6">
                {registrySubmitted ? (
                  <div className="p-6 border border-[#B6A17C]/40 bg-[#17181A] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#B6A17C]">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Registered for Preview Updates</span>
                    </div>
                    <p className="text-sm text-[#F4F1EA]/85">
                      We noted your interest in{' '}
                      <span className="text-[#B6A17C]">{registryInterest}</span>{' '}
                      updates for{' '}
                      <span className="font-mono text-xs">{registryEmail}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setRegistrySubmitted(false);
                        setRegistryEmail('');
                      }}
                      className="mt-2 text-xs font-mono underline text-[#F4F1EA]/70 hover:text-[#F4F1EA] cursor-pointer"
                    >
                      Register another address
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegistrySubmit} className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-[#F4F1EA]/60 mr-2">
                        Interest:
                      </span>
                      {(['Everyday', 'Art & Statement', 'Both'] as const).map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setRegistryInterest(option)}
                            className={`min-h-[36px] px-3 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                              registryInterest === option
                                ? 'bg-[#B6A17C] text-[#101112] border-[#B6A17C]'
                                : 'border-[#F4F1EA]/20 text-[#F4F1EA]/75 hover:border-[#F4F1EA]/50'
                            }`}
                          >
                            {option}
                          </button>
                        ),
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={registryEmail}
                        onChange={(e) => setRegistryEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-label="Email address for launch updates"
                        className="flex-1 min-h-[44px] px-4 py-2.5 bg-[#1B1D20] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/40 focus:outline-none focus:border-[#B6A17C]"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] px-6 py-2.5 bg-[#B6A17C] text-[#101112] hover:bg-[#F4F1EA] transition-colors text-xs font-mono tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request Launch Note
                      </button>
                    </div>

                    {registryError && (
                      <p className="text-xs font-mono text-[#E07A88]">
                        {registryError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
