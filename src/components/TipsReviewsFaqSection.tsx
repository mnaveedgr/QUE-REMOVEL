import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { FAQ_ITEMS, MOVING_TIPS, REVIEW_PLATFORMS } from '../data/queRemovalData';

export function TipsReviewsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="tips" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8 space-y-20">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#205884] mb-2">
                Customer Feedback &amp; Transparency
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#205884] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Independent ratings across review platforms
              </h2>
            </div>
            <p className="text-sm text-[#4a5a68] max-w-sm">
              Check public customer reviews directly before booking and request a written quote
              confirming all timings and cover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEW_PLATFORMS.map((item) => (
              <div
                key={item.platform}
                className="flex flex-col justify-between rounded-xl border border-[#dce3ea] bg-[#f5f7f9] p-7 lg:p-8"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#dce3ea]">
                    <h3 className="text-lg font-bold text-[#344858]">{item.platform}</h3>
                    <p className="text-3xl font-bold text-[#205884] tabular-nums">
                      {item.rating}
                      <span className="text-base font-normal text-[#4a5a68] ml-1">
                        {item.scale}
                      </span>
                    </p>
                  </div>

                  <p className="mt-5 text-[15px] leading-[1.6] text-[#344858]">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a5a68]">
                    {item.note}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#dce3ea]">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#205884] hover:text-[#184468] transition-colors whitespace-nowrap"
                  >
                    <span>Read reviews on {item.platform}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 border-t border-[#dce3ea]">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#205884] mb-2">
              Moving Tips
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#205884] leading-tight mb-8"
              style={{ textWrap: 'balance' }}
            >
              Four steps for a smoother moving day
            </h2>

            <div className="divide-y divide-[#dce3ea] border-t border-b border-[#dce3ea]">
              {MOVING_TIPS.map((tip) => (
                <div key={tip.number} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold text-[#205884] tabular-nums">
                      {tip.number}.
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#344858] mb-1">
                        {tip.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4a5a68]">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold text-[#205884] mb-2">
              Frequently Asked Questions
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#205884] leading-tight mb-8"
              style={{ textWrap: 'balance' }}
            >
              Practical details before you book
            </h2>

            <div className="divide-y divide-[#dce3ea] border-t border-b border-[#dce3ea]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205884]"
                    >
                      <span className="text-[15px] sm:text-base font-semibold text-[#344858]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#4a5a68] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#205884]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-[15px] leading-[1.6] text-[#4a5a68]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
