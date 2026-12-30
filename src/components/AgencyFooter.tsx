import React from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT, LegalDrawerType } from '../data/agencyData';

interface AgencyFooterProps {
  onOpenLegal: (type: LegalDrawerType) => void;
}

export const AgencyFooter: React.FC<AgencyFooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="bg-[#041812] py-14 text-sm text-[#8FB0A3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="text-lg font-semibold tracking-tight text-[#F4F9F6]"
            >
              Solita Solutions
            </a>
            <p className="mt-3 max-w-sm leading-relaxed text-[#8FB0A3]">
              Practical AI systems, WhatsApp and email automation, custom web
              and mobile apps, and revenue workflows.
            </p>
            <p className="mt-4 font-mono text-xs text-[#8FB0A3]">
              {AGENCY_CONTACT.location}
            </p>
          </div>

          {/* Products Column */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium text-[#F4F9F6]">
              Products
            </h2>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a
                  href={AGENCY_CONTACT.zellonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00E676]"
                >
                  <span>ZellonAI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONTACT.vistaroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00E676]"
                >
                  <span>VistaroAI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="transition-colors hover:text-[#00E676]"
                >
                  Missed Call to SMS App
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-medium text-[#F4F9F6]">
              Direct Contact
            </h2>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a
                  href={AGENCY_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F9F6] transition-colors hover:text-[#00E676] tabular-nums"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#00E676]"
                    aria-hidden="true"
                  />
                  <span>{AGENCY_CONTACT.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F9F6] transition-colors hover:text-[#00E676] break-all"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>{AGENCY_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[rgba(0,230,118,0.16)] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[#8FB0A3]">
            © {new Date().getFullYear()} {AGENCY_CONTACT.name} ·{' '}
            {AGENCY_CONTACT.location}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="min-h-[36px] text-left transition-colors hover:text-[#00E676] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="min-h-[36px] text-left transition-colors hover:text-[#00E676] cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('compliance')}
              className="min-h-[36px] text-left transition-colors hover:text-[#00E676] cursor-pointer"
            >
              Compliance
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
