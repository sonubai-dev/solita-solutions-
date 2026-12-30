import React from 'react';
import { Check, MessageCircle, ShieldCheck, Smartphone } from 'lucide-react';
import {
  AGENCY_CONTACT,
  MISSCALL_DRAWER_DETAILS,
} from '../data/agencyData';
import { SlideDrawer } from './SlideDrawer';

interface MissedCallDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToScope: () => void;
}

export const MissedCallDrawer: React.FC<MissedCallDrawerProps> = ({
  isOpen,
  onClose,
  onAddToScope,
}) => {
  const demoMessage = encodeURIComponent(
    'Hi Solita Solutions, I want a demo of the Missed Call to SMS Android App for my business.'
  );
  const demoWhatsAppUrl = `${AGENCY_CONTACT.whatsappUrl}?text=${demoMessage}`;

  return (
    <SlideDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={MISSCALL_DRAWER_DETAILS.title}
      subtitle={MISSCALL_DRAWER_DETAILS.subtitle}
    >
      <div className="space-y-7 text-sm leading-relaxed">
        <div className="flex items-start gap-3 rounded-lg bg-[#041812] p-4 border border-[rgba(0,230,118,0.16)]">
          <Smartphone
            className="mt-0.5 h-5 w-5 shrink-0 text-[#00E676]"
            aria-hidden="true"
          />
          <p className="text-[#D6E6DF]">{MISSCALL_DRAWER_DETAILS.overview}</p>
        </div>

        <section aria-labelledby="misscall-how-heading">
          <h3
            id="misscall-how-heading"
            className="font-mono text-xs font-medium text-[#00E676]"
          >
            How the zero-server flow works
          </h3>
          <ol className="mt-3 space-y-3">
            {MISSCALL_DRAWER_DETAILS.architecture.map((step) => (
              <li
                key={step.title}
                className="rounded-lg border border-[rgba(0,230,118,0.16)] bg-[#041812]/70 p-4"
              >
                <p className="font-medium text-[#F4F9F6]">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#8FB0A3]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="misscall-permissions-heading">
          <h3
            id="misscall-permissions-heading"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#10B981]"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Android permissions &amp; privacy</span>
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs text-[#D6E6DF]">
            {MISSCALL_DRAWER_DETAILS.permissions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00E676]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="misscall-usecases-heading">
          <h3
            id="misscall-usecases-heading"
            className="font-mono text-xs font-medium text-[#8FB0A3]"
          >
            Best suited for
          </h3>
          <p className="mt-2 text-sm text-[#F4F9F6]">
            {MISSCALL_DRAWER_DETAILS.idealFor.join(' · ')}
          </p>
        </section>

        <div className="space-y-2.5 border-t border-[rgba(0,230,118,0.2)] pt-5">
          <a
            href={demoWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#00E676] px-5 py-3 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Request Demo on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onAddToScope();
            }}
            className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#041812] px-5 py-2.5 text-sm font-medium text-[#F4F9F6] transition-colors hover:bg-[#0B2E24] cursor-pointer"
          >
            Add to Scope Calculator
          </button>
        </div>
      </div>
    </SlideDrawer>
  );
};
