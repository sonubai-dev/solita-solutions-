import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[rgba(0,230,118,0.14)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00E676]">
              03 · How We Work
            </p>
            <h2
              id="process-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#F4F9F6] sm:text-4xl"
            >
              From first audit to live system in three clear stages.
            </h2>
          </div>

          <a
            href="#scope"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap font-mono text-xs text-[#00E676] underline-offset-4 hover:underline lg:self-auto"
          >
            <span>Start Step 01 with a brief</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.index}
              className="flex h-full flex-col rounded-xl border border-[rgba(0,230,118,0.2)] bg-[#07221B] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-2xl font-semibold text-[#00E676] tabular-nums">
                  {step.index}
                </span>
                {index < PROCESS_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden h-4 w-4 text-[#8FB0A3] md:block"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-4 text-xl font-semibold text-[#F4F9F6]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#8FB0A3]">
                {step.summary}
              </p>

              <div className="mt-auto border-t border-[rgba(0,230,118,0.14)] pt-4 text-xs">
                <span className="font-mono text-[#8FB0A3]">Deliverable</span>
                <p className="mt-1 font-medium text-[#F4F9F6]">{step.output}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
