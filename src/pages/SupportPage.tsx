import { FormEvent, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SUPPORT_FAQS } from '../data/homepageCatalog';
import { Reveal } from '../components/Reveal';

export function SupportPage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Sizing & Fit Guidance');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim().includes('@') || !message.trim()) {
      setFormError('Please enter your name, a valid email, and your inquiry.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="animate-page-enter">
      {/* Obsidian Header */}
      <section className="bg-[#101112] text-[#F4F1EA] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono tracking-[0.2em] text-[#B6A17C]">
              Client Care &amp; Support
            </p>
            <h1
              className="font-display font-normal tracking-tight leading-[1.02]"
              style={{
                fontSize: 'clamp(2.4rem, 4.5vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Transparent guidance before and long after purchase.
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
              Find sizing principles, shipping and warranty commitments, or
              write directly to our client care team.
            </p>
          </div>
        </div>
      </section>

      {/* Warm Ivory Support Pillars & FAQ + Concierge Form */}
      <section className="bg-[#F4F1EA] text-[#101112] py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          {/* 3 Care Pillars */}
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 lg:p-8 bg-[#EFECE3] border border-[#101112]/10 space-y-2">
                <p className="text-xs font-mono text-[#7A1F2D]">
                  01 · Shipping &amp; Dispatch
                </p>
                <h2 className="font-display text-2xl font-medium">
                  Insured Delivery
                </h2>
                <p className="text-sm text-[#101112]/75 leading-relaxed">
                  Tracked, insured dispatch windows and regional duty estimates
                  will appear directly on every product page prior to checkout.
                </p>
              </div>
              <div className="p-6 lg:p-8 bg-[#EFECE3] border border-[#101112]/10 space-y-2">
                <p className="text-xs font-mono text-[#7A1F2D]">
                  02 · Returns &amp; Straps
                </p>
                <h2 className="font-display text-2xl font-medium">
                  Straightforward Exchanges
                </h2>
                <p className="text-sm text-[#101112]/75 leading-relaxed">
                  Unworn pieces in original condition qualify for an easy return
                  or strap-size exchange window without friction.
                </p>
              </div>
              <div className="p-6 lg:p-8 bg-[#EFECE3] border border-[#101112]/10 space-y-2">
                <p className="text-xs font-mono text-[#7A1F2D]">
                  03 · Warranty &amp; Care
                </p>
                <h2 className="font-display text-2xl font-medium">
                  Long-Term Servicing
                </h2>
                <p className="text-sm text-[#101112]/75 leading-relaxed">
                  Comprehensive mechanical warranty coverage and transparent
                  servicing guidance so your timepiece stays accurate for years.
                </p>
              </div>
            </div>
          </Reveal>

          {/* FAQ Accordion + Contact Form Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono text-[#7A1F2D] mb-1">
                  Common Questions
                </p>
                <h2 className="font-display text-3xl font-normal">
                  Sizing, Warranty &amp; Policies
                </h2>
              </div>

              <div className="divide-y divide-[#101112]/12 border-t border-b border-[#101112]/12">
                {SUPPORT_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <span className="block text-xs font-mono text-[#101112]/55 mb-1">
                            {faq.category}
                          </span>
                          <span className="font-display text-xl font-medium text-[#101112]">
                            {faq.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm text-[#101112]/75 leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Client Concierge Form */}
            <div className="lg:col-span-6 bg-[#101112] text-[#F4F1EA] p-8 lg:p-10 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-mono text-[#B6A17C]">
                  Direct Concierge
                </p>
                <h2 className="font-display text-3xl font-normal">
                  Send a Note to the Atelier
                </h2>
                <p className="text-sm text-[#F4F1EA]/70 leading-relaxed">
                  Questions about fit, upcoming launch timing, or private
                  previews? Write to us directly.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 border border-[#B6A17C]/40 bg-[#17181A] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#B6A17C]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Inquiry Recorded</span>
                  </div>
                  <p className="text-sm text-[#F4F1EA]/85 leading-relaxed">
                    Thank you, {name}. Your message regarding{' '}
                    <span className="text-[#B6A17C]">{topic}</span> has been
                    logged for follow-up at{' '}
                    <span className="font-mono text-xs">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="text-xs font-mono underline text-[#F4F1EA]/75 hover:text-[#F4F1EA] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5 text-xs font-mono text-[#F4F1EA]/70">
                      <span>Your Name</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-[#1B1D20] border border-[#F4F1EA]/20 text-sm font-sans text-[#F4F1EA] focus:outline-none focus:border-[#B6A17C]"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs font-mono text-[#F4F1EA]/70">
                      <span>Email Address</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-[#1B1D20] border border-[#F4F1EA]/20 text-sm font-sans text-[#F4F1EA] focus:outline-none focus:border-[#B6A17C]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs font-mono text-[#F4F1EA]/70">
                    <span>Topic</span>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#1B1D20] border border-[#F4F1EA]/20 text-sm font-sans text-[#F4F1EA] focus:outline-none focus:border-[#B6A17C]"
                    >
                      <option>Sizing &amp; Fit Guidance</option>
                      <option>Launch Collection &amp; Pricing</option>
                      <option>Shipping &amp; International Delivery</option>
                      <option>Warranty &amp; Servicing</option>
                      <option>Retailer &amp; Press Inquiries</option>
                    </select>
                  </label>

                  <label className="block space-y-1.5 text-xs font-mono text-[#F4F1EA]/70">
                    <span>Message</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our team assist you?"
                      className="w-full px-3.5 py-2.5 bg-[#1B1D20] border border-[#F4F1EA]/20 text-sm font-sans text-[#F4F1EA] focus:outline-none focus:border-[#B6A17C]"
                    />
                  </label>

                  {formError && (
                    <p className="text-xs font-mono text-[#E07A88]">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[46px] px-6 py-3 bg-[#B6A17C] text-[#101112] hover:bg-[#F4F1EA] transition-colors text-xs font-mono tracking-wider cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
