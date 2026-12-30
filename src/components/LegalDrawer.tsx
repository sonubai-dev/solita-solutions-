import React from 'react';
import { Mail } from 'lucide-react';
import {
  AGENCY_CONTACT,
  LEGAL_DOCUMENTS,
  LegalDrawerType,
} from '../data/agencyData';
import { SlideDrawer } from './SlideDrawer';

interface LegalDrawerProps {
  type: LegalDrawerType | null;
  onClose: () => void;
}

export const LegalDrawer: React.FC<LegalDrawerProps> = ({ type, onClose }) => {
  const doc = type ? LEGAL_DOCUMENTS[type] : null;

  return (
    <SlideDrawer
      isOpen={doc !== null}
      onClose={onClose}
      title={doc?.title ?? ''}
      subtitle={doc?.updatedLabel}
    >
      {doc && (
        <div className="space-y-6 text-sm leading-relaxed">
          <p className="text-[#D6E6DF]">{doc.intro}</p>

          <div className="space-y-5">
            {doc.sections.map((section) => (
              <section
                key={section.heading}
                className="border-t border-[rgba(0,230,118,0.14)] pt-4"
              >
                <h3 className="text-sm font-semibold text-[#F4F9F6]">
                  {section.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#8FB0A3]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="rounded-lg border border-[rgba(0,230,118,0.18)] bg-[#041812] p-4">
            <p className="font-mono text-xs text-[#8FB0A3]">
              Questions or legal notices
            </p>
            <a
              href={`mailto:${AGENCY_CONTACT.email}`}
              className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-[#00E676] hover:underline break-all"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{AGENCY_CONTACT.email}</span>
            </a>
          </div>
        </div>
      )}
    </SlideDrawer>
  );
};
