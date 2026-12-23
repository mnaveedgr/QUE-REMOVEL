import { COMPANY_INFO, PROCESS_STEPS } from '../data/queRemovalData';

export function AboutProcessSection() {
  return (
    <section id="about" className="reveal-section bg-[#233340] text-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-white/15">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium tracking-wide text-[#93c5e8] mb-3">
              About Que Removal Ltd · Est. {COMPANY_INFO.established}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              A family-run London removal company built around careful handling
            </h2>
            <p className="text-base leading-[1.65] text-slate-200 max-w-xl mb-4">
              Operating out of Catherall Road in Islington (N5 2LD) since {COMPANY_INFO.established},
              Que Removal Ltd provides trained removal teams rather than just a driver and a van.
              Whether you are moving out of a studio flat in Hackney or transitioning a growing office
              in Camden, every job is planned around access, stairwells, parking, and timing.
            </p>
            <p className="text-[15px] leading-[1.65] text-slate-200 max-w-xl">
              Registered in England (Company No.{' '}
              <span className="font-semibold text-white tabular-nums">
                {COMPANY_INFO.companyNumber}
              </span>
              ), operating seven days a week from 8:00 AM to 10:00 PM.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/15 bg-white/[0.05] p-6">
              <p className="text-xs font-medium text-[#93c5e8] mb-2">Transit Protection</p>
              <p className="text-3xl font-bold tracking-tight text-white tabular-nums mb-2">
                {COMPANY_INFO.insurance.goodsInTransit}
              </p>
              <p className="text-sm leading-relaxed text-slate-200">
                Goods in Transit insurance included across domestic and commercial moves.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.05] p-6">
              <p className="text-xs font-medium text-[#93c5e8] mb-2">Public Liability</p>
              <p className="text-3xl font-bold tracking-tight text-white tabular-nums mb-2">
                {COMPANY_INFO.insurance.publicLiability}
              </p>
              <p className="text-sm leading-relaxed text-slate-200">
                {COMPANY_INFO.insurance.liabilityNote}.
              </p>
            </div>

            {COMPANY_INFO.accreditations.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-white/15 bg-white/[0.05] p-6"
              >
                <p className="text-xs font-medium text-[#93c5e8] mb-2">{item.short}</p>
                <p className="text-base font-semibold text-white mb-1.5">{item.name}</p>
                <p className="text-sm leading-relaxed text-slate-200">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-14">
          <p className="text-[13px] font-medium tracking-wide text-[#93c5e8] mb-3">
            How Your Move Works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="pt-4 border-t border-white/20">
                <p className="text-sm font-semibold text-[#93c5e8] tabular-nums mb-2">
                  {item.step}.
                </p>
                <h3 className="text-lg font-bold tracking-tight text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-slate-200">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
