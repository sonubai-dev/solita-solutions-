import React from 'react';
import {
  ArrowDownRight,
  Bot,
  Check,
  Code2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { AGENCY_SERVICES } from '../data/agencyData';

interface ServicesGridProps {
  selectedOfferings: string[];
  onAddToScope: (serviceId: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'whatsapp-automation': (
    <MessageCircle className="h-5 w-5 text-[#00E676]" aria-hidden="true" />
  ),
  'email-crm-flows': (
    <Mail className="h-5 w-5 text-[#00E676]" aria-hidden="true" />
  ),
  'custom-web-mobile': (
    <Code2 className="h-5 w-5 text-[#00E676]" aria-hidden="true" />
  ),
  'ai-agents-tools': (
    <Bot className="h-5 w-5 text-[#00E676]" aria-hidden="true" />
  ),
};

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  selectedOfferings,
  onAddToScope,
}) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[rgba(0,230,118,0.14)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#00E676]">
            02 · Agency Services
          </p>
          <h2
            id="services-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#F4F9F6] sm:text-4xl"
          >
            Core engineering services built around measurable workflow wins.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#8FB0A3]">
            Select any capability to bundle it into your WhatsApp or email
            project brief below.
          </p>
        </div>

        {/* Asymmetric Bento Grid (7/5 then 5/7 on desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {AGENCY_SERVICES.map((service) => {
            const isSelected = selectedOfferings.includes(service.id);
            const spanClass =
              service.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <article
                key={service.id}
                className={`flex h-full flex-col rounded-xl border p-6 transition-colors duration-200 sm:p-7 ${spanClass} ${
                  isSelected
                    ? 'border-[rgba(0,230,118,0.5)] bg-[#0B2E24]'
                    : 'border-[rgba(0,230,118,0.2)] bg-[#07221B] hover:bg-[#0B2E24]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812]">
                    {SERVICE_ICONS[service.id]}
                  </div>
                  <span className="font-mono text-xs text-[#8FB0A3] tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#F4F9F6]">
                  {service.index}. {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#8FB0A3] sm:text-[15px]">
                  {service.outcome}
                </p>

                <ul
                  className={`mt-5 grid gap-2.5 border-t border-[rgba(0,230,118,0.14)] pt-5 text-sm ${
                    service.span === 'wide' ? 'sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-[#D6E6DF]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onAddToScope(service.id)}
                    className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#00E676] bg-[#00E676] text-[#041812]'
                        : 'border-[rgba(0,230,118,0.2)] bg-[#041812] text-[#F4F9F6] hover:border-[#00E676]/50 hover:text-[#00E676]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Added to Scope</span>
                      </>
                    ) : (
                      <>
                        <span>Add to Scope</span>
                        <ArrowDownRight
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
