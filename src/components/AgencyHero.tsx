import React, { useState } from 'react';
import {
  ArrowDownRight,
  Bot,
  Check,
  MessageCircle,
  Star,
  AlertTriangle,
} from 'lucide-react';
import {
  AGENCY_CONTACT,
  HERO_WORKFLOWS,
  WorkflowPreviewId,
} from '../data/agencyData';

const STEP_TONE_CLASSES = {
  accent: 'text-[#00E676] border-[rgba(0,230,118,0.35)] bg-[#00E676]/10',
  secondary: 'text-[#10B981] border-[rgba(16,185,129,0.3)] bg-[#10B981]/10',
  highlight: 'text-[#FFD400] border-[rgba(255,212,0,0.3)] bg-[#FFD400]/10',
  alert: 'text-[#FF3B5C] border-[rgba(255,59,92,0.3)] bg-[#FF3B5C]/10',
} as const;

export const AgencyHero: React.FC = () => {
  const [activeWorkflowId, setActiveWorkflowId] =
    useState<WorkflowPreviewId>('whatsapp');

  const activeWorkflow =
    HERO_WORKFLOWS.find((wf) => wf.id === activeWorkflowId) ?? HERO_WORKFLOWS[0];

  const getTabIcon = (id: WorkflowPreviewId) => {
    switch (id) {
      case 'whatsapp':
        return <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'agent':
        return <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'review':
        return <Star className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="top"
      aria-label="Solita Solutions overview"
      className="relative overflow-x-clip border-b border-[rgba(0,230,118,0.14)] py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(0,230,118,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Positioning & CTAs */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="font-mono text-xs text-[#8FB0A3]">
            Gaya, Bihar, India · B2B Automation &amp; Software Agency
          </p>

          <h1 className="mt-4 text-[clamp(2.15rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F9F6]">
            Practical AI systems and revenue workflows built to run every day.
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#8FB0A3] sm:text-[17px]">
            Solita Solutions designs WhatsApp and email automation, custom web
            and mobile apps, and internal AI tools for local businesses, SaaS
            teams, and creators who want fewer missed leads and cleaner ops.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={AGENCY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00E676] px-6 py-3 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Start on WhatsApp</span>
            </a>

            <a
              href="#products"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#07221B] px-6 py-3 text-sm font-semibold text-[#F4F9F6] transition-colors hover:bg-[#0B2E24] sm:w-auto"
            >
              <span>Explore Products</span>
              <ArrowDownRight
                className="h-4 w-4 shrink-0 text-[#00E676]"
                aria-hidden="true"
              />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[rgba(0,230,118,0.16)] pt-6 text-sm sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="font-mono text-xs text-[#8FB0A3]">Flagship products</dt>
              <dd className="mt-1 font-medium text-[#F4F9F6]">
                ZellonAI · VistaroAI
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#8FB0A3]">Core channels</dt>
              <dd className="mt-1 font-medium text-[#F4F9F6]">
                WhatsApp · Email · SMS
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#8FB0A3]">Direct desk</dt>
              <dd className="mt-1 font-mono text-sm text-[#F4F9F6] tabular-nums">
                {AGENCY_CONTACT.whatsappDisplay}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Clean Interactive Workflow Preview Mockup */}
        <div className="flex flex-col lg:col-span-5">
          <div className="flex h-full flex-col rounded-xl border border-[rgba(0,230,118,0.2)] bg-[#07221B] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[rgba(0,230,118,0.16)] pb-4">
              <span className="font-mono text-xs text-[#8FB0A3]">
                Interactive workflow preview
              </span>
              <span className="font-mono text-xs text-[#00E676]">
                Live logic
              </span>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Workflow preview modes"
              className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg bg-[#041812] p-1"
            >
              {HERO_WORKFLOWS.map((wf) => {
                const isActive = wf.id === activeWorkflowId;
                return (
                  <button
                    key={wf.id}
                    type="button"
                    role="tab"
                    id={`hero-tab-${wf.id}`}
                    aria-selected={isActive}
                    aria-controls={`hero-panel-${wf.id}`}
                    onClick={() => setActiveWorkflowId(wf.id)}
                    className={`flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-[11px] font-medium transition-colors cursor-pointer sm:text-xs ${
                      isActive
                        ? 'bg-[#0B2E24] text-[#00E676]'
                        : 'text-[#8FB0A3] hover:text-[#F4F9F6]'
                    }`}
                  >
                    {getTabIcon(wf.id)}
                    <span className="truncate">{wf.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Workflow Panel */}
            <div
              key={activeWorkflow.id}
              id={`hero-panel-${activeWorkflow.id}`}
              role="tabpanel"
              aria-labelledby={`hero-tab-${activeWorkflow.id}`}
              className="mt-5 flex flex-1 flex-col animate-soft-in"
            >
              <h2 className="text-base font-semibold text-[#F4F9F6]">
                {activeWorkflow.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#8FB0A3]">
                {activeWorkflow.summary}
              </p>

              <ol className="mt-5 space-y-3 border-t border-[rgba(0,230,118,0.14)] pt-4">
                {activeWorkflow.steps.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="flex items-start gap-3 rounded-lg bg-[#041812]/70 p-3"
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-medium tabular-nums ${
                        STEP_TONE_CLASSES[step.tone]
                      }`}
                    >
                      {step.tone === 'alert' ? (
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : step.stepNumber === '03' && step.tone === 'accent' ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        step.stepNumber
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#F4F9F6]">
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#8FB0A3]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-auto pt-5 text-xs text-[#8FB0A3]">
                <a
                  href="#scope"
                  className="inline-flex items-center gap-1.5 font-medium text-[#00E676] underline-offset-4 hover:underline"
                >
                  <span>Build a similar workflow in Scope Calculator</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
