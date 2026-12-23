import { useEffect, useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, REMOVAL_SERVICES } from '../data/queRemovalData';

interface QuoteContactSectionProps {
  preselectedService: string;
  preselectedPickup: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  pickup: string;
  dropoff: string;
  moveDate: string;
  propertySize: string;
  notes: string;
}

const PROPERTY_OPTIONS = [
  'Single item / Small load',
  'Studio or 1-bedroom flat',
  '2-bedroom flat or house',
  '3–4 bedroom family home',
  'Small office (up to 10 desks)',
  'Larger commercial office',
  'Storage / Custom job',
];

export function QuoteContactSection({
  preselectedService,
  preselectedPickup,
}: QuoteContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    service: REMOVAL_SERVICES[0].title,
    pickup: '',
    dropoff: '',
    moveDate: '',
    propertySize: PROPERTY_OPTIONS[1],
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedPickup) {
      setForm((prev) => ({ ...prev, pickup: preselectedPickup }));
    }
  }, [preselectedPickup]);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim().replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.pickup.trim()) nextErrors.pickup = 'Please enter a pickup postcode or area.';
    if (!form.dropoff.trim()) nextErrors.dropoff = 'Please enter a delivery postcode or area.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryText = (refCode: string) =>
    [
      `Quote Reference: ${refCode}`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Property / Size: ${form.propertySize}`,
      `Pickup: ${form.pickup}`,
      `Delivery: ${form.dropoff}`,
      `Preferred Date: ${form.moveDate || 'Flexible'}`,
      `Notes: ${form.notes || 'None provided'}`,
    ].join('\n');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const code = `QUE-${String(Date.now()).slice(-5)}`;
    setSubmittedRef(code);
  };

  const handleCopy = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedRef));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedRef
    ? `mailto:info@queremoval.com?subject=${encodeURIComponent(
        `Moving Quote Request (${submittedRef}) - ${form.service}`
      )}&body=${encodeURIComponent(buildSummaryText(submittedRef))}`
    : COMPANY_INFO.emails[0].href;

  return (
    <section
      id="quote"
      className="reveal-section bg-[#f5f7f9] py-20 lg:py-24 border-t border-[#dce3ea]"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#205884] mb-2">
              Free Written Estimate
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#205884] leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Request your London moving quote
            </h2>
            <p className="text-base leading-[1.6] text-[#4a5a68] mb-8">
              Share your postcodes, access notes, and preferred moving date. We recommend requesting
              written confirmation of crew size, hourly or fixed scope, and insurance cover before
              booking.
            </p>

            <div className="space-y-5 border-t border-[#dce3ea] pt-7">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#205884] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#344858] mb-1">Phone Lines</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="text-sm font-medium text-[#205884] hover:text-[#184468] transition-colors tabular-nums"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#205884] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#344858] mb-1">Email</p>
                  <div className="flex flex-col gap-0.5">
                    {COMPANY_INFO.emails.map((email) => (
                      <a
                        key={email.display}
                        href={email.href}
                        className="text-sm text-[#205884] hover:text-[#184468] transition-colors"
                      >
                        {email.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#205884] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#344858] mb-1">Operational Address</p>
                  <p className="text-sm text-[#4a5a68]">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#205884] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#344858] mb-1">Business Hours</p>
                  <p className="text-sm text-[#4a5a68]">{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#dce3ea] bg-white p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-[#205884] mb-1">
                      Quote Brief Ready · {submittedRef}
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight text-[#344858]">
                      Your move details are prepared
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a5a68]">
                      Send this brief directly to <span className="font-medium text-[#344858]">info@queremoval.com</span> or call{' '}
                      <a
                        href={COMPANY_INFO.phones[0].href}
                        className="font-medium text-[#205884] underline underline-offset-4 tabular-nums"
                      >
                        {COMPANY_INFO.phones[0].display}
                      </a>{' '}
                      quoting reference <span className="font-semibold text-[#344858] tabular-nums">{submittedRef}</span>.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg bg-[#f5f7f9] border border-[#dce3ea] p-5 text-sm">
                    <div>
                      <dt className="text-xs text-[#4a5a68]">Service</dt>
                      <dd className="font-semibold text-[#344858] mt-0.5">{form.service}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4a5a68]">Property / Size</dt>
                      <dd className="font-semibold text-[#344858] mt-0.5">{form.propertySize}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4a5a68]">Pickup</dt>
                      <dd className="font-semibold text-[#344858] mt-0.5">{form.pickup}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4a5a68]">Delivery</dt>
                      <dd className="font-semibold text-[#344858] mt-0.5">{form.dropoff}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4a5a68]">Contact</dt>
                      <dd className="font-semibold text-[#344858] mt-0.5">{form.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4a5a68]">Preferred Date</dt>
                      <dd className="font-semibold text-[#344858] mt-0.5 tabular-nums">
                        {form.moveDate || 'Flexible'}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex h-11 items-center justify-center rounded-md bg-[#205884] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#184468] whitespace-nowrap"
                    >
                      Send via Email
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-11 items-center gap-2 rounded-md border border-[#dce3ea] bg-white px-4 text-sm font-semibold text-[#344858] transition-colors hover:border-[#205884] hover:text-[#205884] whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#205884]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="inline-flex h-11 items-center px-2 text-sm font-medium text-[#4a5a68] hover:text-[#205884] underline underline-offset-4 cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Sarah Patel"
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] placeholder:text-[#94a3b8] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="020 8123 7369"
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] placeholder:text-[#94a3b8] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20 tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@example.co.uk"
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] placeholder:text-[#94a3b8] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="moveDate" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Preferred Move Date
                      </label>
                      <input
                        id="moveDate"
                        type="date"
                        value={form.moveDate}
                        onChange={(e) => updateField('moveDate', e.target.value)}
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20 tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Service Required
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20"
                      >
                        {REMOVAL_SERVICES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="propertySize" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Property / Load Size
                      </label>
                      <select
                        id="propertySize"
                        value={form.propertySize}
                        onChange={(e) => updateField('propertySize', e.target.value)}
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20"
                      >
                        {PROPERTY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="pickup" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Pickup Postcode / Area *
                      </label>
                      <input
                        id="pickup"
                        type="text"
                        value={form.pickup}
                        onChange={(e) => updateField('pickup', e.target.value)}
                        placeholder="e.g. Islington N5"
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] placeholder:text-[#94a3b8] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20"
                      />
                      {errors.pickup && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.pickup}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="dropoff" className="block text-xs font-semibold text-[#344858] mb-1.5">
                        Delivery Postcode / Area *
                      </label>
                      <input
                        id="dropoff"
                        type="text"
                        value={form.dropoff}
                        onChange={(e) => updateField('dropoff', e.target.value)}
                        placeholder="e.g. Camden NW1"
                        className="w-full h-11 rounded-md border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#344858] placeholder:text-[#94a3b8] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20"
                      />
                      {errors.dropoff && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.dropoff}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-xs font-semibold text-[#344858] mb-1.5">
                      Access, Stairs, Packing or Specialist Items
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Floor levels, lift availability, parking restrictions, upright pianos, or beds needing disassembly..."
                      className="w-full rounded-md border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm text-[#344858] placeholder:text-[#94a3b8] focus:border-[#205884] focus:outline-none focus:ring-2 focus:ring-[#205884]/20 resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#4a5a68]">
                      Prepares a ready-to-send quote brief for info@queremoval.com.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center rounded-md bg-[#205884] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#184468] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344858]"
                    >
                      Prepare Quote Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
