import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_NOTES, JournalArticle } from '../data/homepageCatalog';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function JournalPage() {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(
    null,
  );

  const filteredArticles = useMemo(() => {
    if (categoryFilter === 'All') return JOURNAL_NOTES;
    return JOURNAL_NOTES.filter((a) => a.category === categoryFilter);
  }, [categoryFilter]);

  if (selectedArticle) {
    return (
      <div className="animate-page-enter bg-[#F4F1EA] text-[#101112] py-12 lg:py-20">
        <article className="max-w-3xl mx-auto px-6 space-y-8">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="min-h-[40px] inline-flex items-center gap-2 text-xs font-mono text-[#101112]/70 hover:text-[#101112] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Journal</span>
          </button>

          <header className="space-y-4 border-b border-[#101112]/12 pb-8">
            <p className="text-xs font-mono text-[#7A1F2D]">
              {selectedArticle.index} · {selectedArticle.category} ·{' '}
              {selectedArticle.readTime}
            </p>
            <h1
              className="font-display text-4xl lg:text-5xl font-normal tracking-tight leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {selectedArticle.title}
            </h1>
            <p className="font-display italic text-2xl text-[#101112]/75">
              “{selectedArticle.leadQuote}”
            </p>
          </header>

          {selectedArticle.imageUrl && (
            <div className="aspect-[16/10] bg-[#E7E2D6] overflow-hidden">
              <ResilientImage
                src={selectedArticle.imageUrl}
                alt={selectedArticle.imageAlt}
                fallbackTitle={selectedArticle.title}
                theme="light"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-6 text-base lg:text-lg leading-relaxed text-[#101112]/85">
            {selectedArticle.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="animate-page-enter">
      {/* Obsidian Header */}
      <section className="bg-[#101112] text-[#F4F1EA] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono tracking-[0.2em] text-[#B6A17C]">
              Journal &amp; Editorial Stories
            </p>
            <h1
              className="font-display font-normal tracking-tight leading-[1.02]"
              style={{
                fontSize: 'clamp(2.4rem, 4.5vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Essays on material craft, wearability, and visual restraint.
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
              Independent editorial dispatches exploring how watch design
              intersects with everyday life, material patina, and personal
              expression.
            </p>
          </div>
        </div>
      </section>

      {/* Warm Ivory Essays Grid */}
      <section className="bg-[#F4F1EA] text-[#101112] py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E2D6]"
            role="group"
            aria-label="Filter journal essays by category"
          >
            {['All', 'Design Direction', 'Material Study', 'Craftsmanship'].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[38px] px-4 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#101112] text-[#F4F1EA]'
                      : 'text-[#101112]/70 hover:text-[#101112]'
                  }`}
                >
                  {cat}
                </button>
              ),
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredArticles.map((article, idx) => (
              <Reveal key={article.index} delayMs={idx * 70}>
                <article className="bg-[#EFECE3] border border-[#101112]/10 flex flex-col justify-between h-full group">
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="block w-full aspect-[16/10] bg-[#E7E2D6] overflow-hidden cursor-pointer"
                    >
                      <ResilientImage
                        src={article.imageUrl}
                        alt={article.imageAlt}
                        fallbackTitle={article.title}
                        theme="light"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                    <div className="p-6 lg:p-8 space-y-3">
                      <p className="text-xs font-mono text-[#101112]/60">
                        {article.index} · {article.category} · {article.readTime}
                      </p>
                      <h2 className="font-display text-2xl lg:text-3xl font-medium leading-snug">
                        <button
                          type="button"
                          onClick={() => setSelectedArticle(article)}
                          className="text-left hover:text-[#7A1F2D] transition-colors cursor-pointer"
                        >
                          {article.title}
                        </button>
                      </h2>
                      <p className="text-sm text-[#101112]/75 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 lg:px-8 pb-6 pt-4 border-t border-[#101112]/8">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="min-h-[40px] inline-flex items-center gap-2 text-xs font-mono text-[#101112] hover:text-[#7A1F2D] cursor-pointer"
                    >
                      <span>Read Full Essay</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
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
