import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { COVERAGE_AREAS } from '../data/queRemovalData';

interface CoverageSectionProps {
  onSelectAreaQuote: (areaName: string) => void;
}

export function CoverageSection({ onSelectAreaQuote }: CoverageSectionProps) {
  const [selectedId, setSelectedId] = useState(COVERAGE_AREAS[0].id);
  const activeArea = COVERAGE_AREAS.find((area) => area.id === selectedId) ?? COVERAGE_AREAS[0];

  return (
    <section id="coverage" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold text-[#205884] mb-2">
            London Coverage Areas
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#205884] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Local knowledge across North, East &amp; Greater London
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[#4a5a68]">
            Select your borough below to see how our crews plan parking bays, stairwells, red-route
            loading windows, and scheduling from our Islington base.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div
            role="tablist"
            aria-label="Select London coverage area"
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
          >
            {COVERAGE_AREAS.map((area) => {
              const isSelected = area.id === activeArea.id;
              return (
                <button
                  key={area.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(area.id)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-left transition-colors duration-150 border cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205884] ${
                    isSelected
                      ? 'bg-[#205884] text-white border-[#205884]'
                      : 'bg-white text-[#344858] border-[#dce3ea] hover:bg-[#f5f7f9] hover:border-[#205884]/40'
                  }`}
                >
                  <span className="font-semibold text-[15px]">{area.name}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isSelected ? 'text-[#cbe2f2]' : 'text-[#4a5a68]'
                    }`}
                  >
                    {area.postcodePrefix}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#dce3ea] bg-[#f5f7f9] p-8 lg:p-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#4a5a68] mb-3">
                <MapPin className="h-3.5 w-3.5 text-[#205884]" aria-hidden="true" />
                <span className="font-semibold text-[#205884] tabular-nums">
                  {activeArea.postcodePrefix}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArea.role}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#344858] mb-4">
                Removals in {activeArea.name}
              </h3>

              <p className="text-base leading-[1.65] text-[#4a5a68] mb-8 max-w-2xl">
                {activeArea.details}
              </p>

              <div className="border-t border-[#dce3ea] pt-6">
                <p className="text-xs font-semibold text-[#344858] mb-4">
                  Local Access &amp; Planning Notes
                </p>
                <ul className="space-y-3">
                  {activeArea.accessNotes.map((note, idx) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-[15px] text-[#344858]"
                    >
                      <span className="text-xs font-semibold text-[#205884] tabular-nums mt-1">
                        0{idx + 1}.
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#dce3ea] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#4a5a68]">
                Dispatched from Catherall Road, London N5 2LD
              </p>
              <button
                type="button"
                onClick={() => onSelectAreaQuote(`${activeArea.name} (${activeArea.postcodePrefix})`)}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#205884] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#184468] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344858]"
              >
                <span>Quote a move in {activeArea.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
