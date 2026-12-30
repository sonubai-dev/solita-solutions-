import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  AGENCY_CONTACT,
  BUSINESS_TYPES,
  BusinessType,
  SCOPE_OFFERINGS,
  buildMailtoBriefUrl,
  buildScopeBrief,
  buildWhatsAppBriefUrl,
} from '../data/agencyData';

interface ScopeCalculatorProps {
  selectedOfferings: string[];
  onToggleOffering: (id: string) => void;
  onResetOfferings: () => void;
}

export const ScopeCalculator: React.FC<ScopeCalculatorProps> = ({
  selectedOfferings,
  onToggleOffering,
  onResetOfferings,
}) => {
  const [businessType, setBusinessType] = useState<BusinessType | ''>('');
  const [city, setCity] = useState('');
  const [contactName, setContactName] = useState('');
  const [notes, setNotes] = useState('');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [dispatchNotice, setDispatchNotice] = useState<string | null>(null);

  const brief = useMemo(
    () =>
      buildScopeBrief({
        offerings: selectedOfferings,
        businessType,
        city,
        contactName,
        notes,
      }),
    [selectedOfferings, businessType, city, contactName, notes]
  );

  const whatsappUrl = useMemo(() => buildWhatsAppBriefUrl(brief), [brief]);
  const mailtoUrl = useMemo(
    () =>
      buildMailtoBriefUrl(
        { offerings: selectedOfferings, businessType, city, contactName, notes },
        brief
      ),
    [selectedOfferings, businessType, city, contactName, notes, brief]
  );

  const validate = (): boolean => {
    const errors: string[] = [];
    if (selectedOfferings.length === 0) {
      errors.push('Select at least one service or product.');
    }
    if (!businessType) {
      errors.push('Select your business type.');
    }
    if (!city.trim()) {
      errors.push('Enter your city or region.');
    }
    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleDispatchClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    channel: 'WhatsApp' | 'Email'
  ) => {
    if (!validate()) {
      event.preventDefault();
      setDispatchNotice(null);
      return;
    }

    setValidationErrors([]);
    setDispatchNotice(
      channel === 'WhatsApp'
        ? `Opening WhatsApp chat to ${AGENCY_CONTACT.whatsappDisplay} with your pre-filled brief.`
        : `Opening your email app addressed to ${AGENCY_CONTACT.email}.`
    );
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    onResetOfferings();
    setBusinessType('');
    setCity('');
    setContactName('');
    setNotes('');
    setValidationErrors([]);
    setDispatchNotice(null);
    setCopied(false);
  };

  return (
    <section
      id="scope"
      aria-labelledby="scope-heading"
      className="border-b border-[rgba(0,230,118,0.14)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#00E676]">
            04 · Scope Calculator
          </p>
          <h2
            id="scope-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#F4F9F6] sm:text-4xl"
          >
            Build your project brief and send it straight to WhatsApp.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#8FB0A3]">
            Pick what you need, your business category, and your location. We
            format a clean brief without guessed pricing so our Audit call
            starts with real facts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Structured Controls */}
          <div className="rounded-xl border border-[rgba(0,230,118,0.2)] bg-[#07221B] p-5 sm:p-7 lg:col-span-7">
            <div className="space-y-7">
              {/* Step 1: Offerings */}
              <fieldset>
                <legend className="text-sm font-semibold text-[#F4F9F6]">
                  1. Service or product focus{' '}
                  <span className="font-mono text-xs font-normal text-[#8FB0A3]">
                    (select one or more)
                  </span>
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SCOPE_OFFERINGS.map((offering) => {
                    const checked = selectedOfferings.includes(offering.id);
                    return (
                      <button
                        key={offering.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => {
                          onToggleOffering(offering.id);
                          setValidationErrors([]);
                          setDispatchNotice(null);
                        }}
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#00E676] bg-[#0B2E24] text-[#F4F9F6]'
                            : 'border-[rgba(0,230,118,0.16)] bg-[#041812] text-[#8FB0A3] hover:border-[rgba(0,230,118,0.35)] hover:text-[#F4F9F6]'
                        }`}
                      >
                        <span className="truncate font-medium">
                          {offering.label}
                        </span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#00E676] bg-[#00E676] text-[#041812]'
                              : 'border-[rgba(0,230,118,0.25)] bg-transparent'
                          }`}
                        >
                          {checked && (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 2: Business Type */}
              <fieldset>
                <legend className="text-sm font-semibold text-[#F4F9F6]">
                  2. Business type
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {BUSINESS_TYPES.map((type) => {
                    const active = businessType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setBusinessType(type);
                          setValidationErrors([]);
                          setDispatchNotice(null);
                        }}
                        className={`flex min-h-[44px] items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#00E676] bg-[#00E676] text-[#041812]'
                            : 'border-[rgba(0,230,118,0.16)] bg-[#041812] text-[#8FB0A3] hover:border-[rgba(0,230,118,0.35)] hover:text-[#F4F9F6]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 3: City / Region + Optional Contact */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="scope-city"
                    className="block text-sm font-semibold text-[#F4F9F6]"
                  >
                    3. City / Region
                  </label>
                  <input
                    id="scope-city"
                    type="text"
                    value={city}
                    onChange={(event) => {
                      setCity(event.target.value);
                      setValidationErrors([]);
                      setDispatchNotice(null);
                    }}
                    placeholder="e.g. Gaya, Patna, Bengaluru"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812] px-3.5 py-2.5 text-sm text-[#F4F9F6] placeholder-[#8FB0A3]/60 transition-colors focus:border-[#00E676]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="scope-name"
                    className="block text-sm font-semibold text-[#F4F9F6]"
                  >
                    Your name{' '}
                    <span className="font-mono text-xs font-normal text-[#8FB0A3]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="scope-name"
                    type="text"
                    value={contactName}
                    onChange={(event) => setContactName(event.target.value)}
                    placeholder="e.g. Rahul Verma"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812] px-3.5 py-2.5 text-sm text-[#F4F9F6] placeholder-[#8FB0A3]/60 transition-colors focus:border-[#00E676]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="scope-notes"
                  className="block text-sm font-semibold text-[#F4F9F6]"
                >
                  Short workflow note{' '}
                  <span className="font-mono text-xs font-normal text-[#8FB0A3]">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="scope-notes"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Describe the bottleneck, missed calls, or app idea you want to solve."
                  className="mt-2 w-full resize-none rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812] px-3.5 py-2.5 text-sm text-[#F4F9F6] placeholder-[#8FB0A3]/60 transition-colors focus:border-[#00E676]"
                />
              </div>

              {validationErrors.length > 0 && (
                <div
                  role="alert"
                  className="rounded-lg border border-[rgba(255,59,92,0.4)] bg-[#FF3B5C]/10 p-3.5 text-xs text-[#F4F9F6]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B5C]"
                      aria-hidden="true"
                    />
                    <ul className="space-y-1">
                      {validationErrors.map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {dispatchNotice && (
                <div
                  role="status"
                  className="rounded-lg border border-[rgba(0,230,118,0.35)] bg-[#00E676]/10 p-3.5 text-xs text-[#F4F9F6]"
                >
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00E676]"
                      aria-hidden="true"
                    />
                    <span>{dispatchNotice}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Live Brief Preview & Actions */}
          <div className="flex flex-col rounded-xl border border-[rgba(0,230,118,0.2)] bg-[#07221B] p-5 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-medium text-[#00E676]">
                Generated brief preview
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2 text-xs text-[#8FB0A3] transition-colors hover:bg-[#041812] hover:text-[#F4F9F6] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <pre className="mt-3 flex-1 overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-[rgba(0,230,118,0.16)] bg-[#041812] p-4 font-mono text-xs leading-relaxed text-[#D6E6DF]">
              {brief}
            </pre>

            <div className="mt-5 space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => handleDispatchClick(event, 'WhatsApp')}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00E676] px-5 py-3 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Brief on WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={mailtoUrl}
                  onClick={(event) => handleDispatchClick(event, 'Email')}
                  className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812] px-4 py-2.5 text-xs font-semibold text-[#F4F9F6] transition-colors hover:bg-[#0B2E24]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <span>Email Fallback</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812] px-4 py-2.5 text-xs font-semibold text-[#F4F9F6] transition-colors hover:bg-[#0B2E24] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#00E676]"
                        aria-hidden="true"
                      />
                      <span className="text-[#00E676]">Copied Brief</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 shrink-0 text-[#8FB0A3]"
                        aria-hidden="true"
                      />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#8FB0A3]">
              Direct WhatsApp: {AGENCY_CONTACT.whatsappDisplay} · Email:{' '}
              {AGENCY_CONTACT.email}. Stored only in your browser until you send.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
