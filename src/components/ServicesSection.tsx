import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { REMOVAL_SERVICES, ServiceCategory } from '../data/queRemovalData';
import { SafeImage } from './SafeImage';

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'specialist', label: 'Specialist' },
];

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceQuote }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? REMOVAL_SERVICES
      : REMOVAL_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#205884] mb-2">
              Removal &amp; Relocation Services
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#205884] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Every move handled with trained care
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#4a5a68]">
              From single-item man and van trips across Islington to full household and out-of-hours
              office relocations across London.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter removal services"
            className="inline-flex items-center gap-1 rounded-lg bg-[#f5f7f9] p-1 border border-[#dce3ea] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205884] ${
                    isActive
                      ? 'bg-[#205884] text-white shadow-sm'
                      : 'text-[#344858] hover:text-[#205884]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredServices.map((service) => {
            const spanClass =
              activeCategory === 'all' && service.featured ? 'lg:col-span-2' : 'lg:col-span-1';
            const hasImage = Boolean(service.image);

            return (
              <article
                key={service.id}
                className={`${spanClass} group flex flex-col overflow-hidden rounded-xl border border-[#dce3ea] bg-white transition-colors duration-200 hover:border-[#205884]/45`}
              >
                {hasImage && service.image && (
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#f5f7f9]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        service.imagePosition ?? 'object-center'
                      }`}
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#4a5a68] mb-3">
                      <span className="font-semibold text-[#205884] tabular-nums">
                        {service.number}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.categoryLabel}</span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#344858] mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-[15px] leading-[1.6] text-[#4a5a68] mb-5">
                      {service.summary}
                    </p>

                    <ul className="space-y-1.5 border-t border-[#dce3ea] pt-4 text-[13px] text-[#4a5a68]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#205884] font-bold">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#dce3ea]">
                    <button
                      type="button"
                      onClick={() => onSelectServiceQuote(service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#205884] transition-colors hover:text-[#184468] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#205884]"
                    >
                      <span>Request quote for this service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
