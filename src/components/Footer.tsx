import { ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/queRemovalData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#233340] text-slate-200 border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div>
            <a
              href="#top"
              aria-label="Que Removal Ltd — Back to top"
              className="inline-flex items-center rounded-lg bg-white px-3.5 py-2 mb-4 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7cb3dc]"
            >
              <img
                src="./assets/aistudio/que_removel_logo_bcd9a1f0.png"
                alt="Que Removal Ltd"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300 mb-3">
              Family-run London house &amp; office removals since {COMPANY_INFO.established}.
              Member of the National Guild of Removers &amp; Storers (NGRS) and RIOS.
            </p>
            <p className="text-xs text-slate-400 tabular-nums">
              Company No. {COMPANY_INFO.companyNumber}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-white mb-4">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#coverage" className="hover:text-white transition-colors">
                  London Coverage
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About &amp; Insurance
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Move Gallery
                </a>
              </li>
              <li>
                <a href="#tips" className="hover:text-white transition-colors">
                  Reviews &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-white mb-4">Contact</p>
            <ul className="space-y-2.5 text-sm">
              <li>{COMPANY_INFO.address}</li>
              <li>
                <a
                  href={COMPANY_INFO.phones[0].href}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phones[0].display}
                </a>
                <span className="mx-2 text-slate-500">/</span>
                <a
                  href={COMPANY_INFO.phones[1].href}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phones[1].display}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emails[0].href}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.emails[0].display}
                </a>
              </li>
              <li className="text-slate-400 text-xs">{COMPANY_INFO.hours}</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-white mb-4">Official Links</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>queremoval.com</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.facebookPhotosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Facebook Photos</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>
            Up to {COMPANY_INFO.insurance.goodsInTransit} Goods in Transit · Up to{' '}
            {COMPANY_INFO.insurance.publicLiability} Public Liability
          </p>
        </div>
      </div>
    </footer>
  );
}
