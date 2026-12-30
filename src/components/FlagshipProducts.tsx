import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  FileText,
  FolderArchive,
  Grid2x2,
  Image as ImageIcon,
  MessageSquare,
  PhoneMissed,
  QrCode,
  ShieldCheck,
  Smartphone,
  Star,
} from 'lucide-react';
import {
  FLAGSHIP_PRODUCTS,
  ProductItem,
  ProductTabId,
} from '../data/agencyData';

interface FlagshipProductsProps {
  onOpenMissedCallDrawer: () => void;
  onAddToScope: (offeringId: string) => void;
}

const PRODUCT_TABS: { id: ProductTabId; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'zellon', label: 'ZellonAI' },
  { id: 'vistaro', label: 'VistaroAI' },
  { id: 'misscall', label: 'Missed Call to SMS' },
];

type VistaroPreset = '2x2' | '3x1' | 'carousel';

const ZellonInteractivePreview: React.FC = () => {
  const [rating, setRating] = useState<number>(5);
  const isPositive = rating >= 4;

  return (
    <div className="rounded-lg bg-[#041812] p-4">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-[#8FB0A3]">
          <QrCode className="h-3.5 w-3.5 text-[#00E676]" aria-hidden="true" />
          <span>Try QR rating routing</span>
        </span>
        <span className="font-mono text-[#8FB0A3] tabular-nums">{rating}/5</span>
      </div>

      <div
        className="mt-3 flex items-center gap-1.5"
        role="group"
        aria-label="Simulate customer star rating"
      >
        {[1, 2, 3, 4, 5].map((value) => {
          const active = value <= rating;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} out of 5 stars`}
              aria-pressed={rating === value}
              className={`flex h-10 w-10 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                active
                  ? isPositive
                    ? 'border-[rgba(255,212,0,0.45)] bg-[#FFD400]/10 text-[#FFD400]'
                    : 'border-[rgba(255,59,92,0.45)] bg-[#FF3B5C]/10 text-[#FF3B5C]'
                  : 'border-[rgba(0,230,118,0.14)] bg-[#07221B] text-[#8FB0A3] hover:text-[#F4F9F6]'
              }`}
            >
              <Star
                className="h-4 w-4"
                fill={active ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div
        className={`mt-3 rounded-md border px-3 py-2.5 text-xs ${
          isPositive
            ? 'border-[rgba(0,230,118,0.3)] bg-[#00E676]/10 text-[#F4F9F6]'
            : 'border-[rgba(255,59,92,0.35)] bg-[#FF3B5C]/10 text-[#F4F9F6]'
        }`}
      >
        {isPositive ? (
          <div className="flex items-start gap-2">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#00E676]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#00E676]">
                Routed to Google Review
              </p>
              <p className="mt-0.5 text-[#8FB0A3]">
                Guest sees your direct review link with one-tap handoff.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B5C]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#FF3B5C]">
                Private Issue Triage
              </p>
              <p className="mt-0.5 text-[#8FB0A3]">
                Feedback stays private so the manager can resolve it directly.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const VistaroInteractivePreview: React.FC = () => {
  const [preset, setPreset] = useState<VistaroPreset>('2x2');

  const panelCount = preset === '2x2' ? 4 : preset === '3x1' ? 3 : 5;

  const gridClass =
    preset === '2x2'
      ? 'grid-cols-2'
      : preset === '3x1'
      ? 'grid-cols-3'
      : 'grid-cols-5';

  return (
    <div className="rounded-lg bg-[#041812] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8FB0A3]">
          <Grid2x2 className="h-3.5 w-3.5 text-[#00E676]" aria-hidden="true" />
          <span>Grid slicer preview</span>
        </span>
        <div
          className="inline-flex gap-1 rounded-md bg-[#07221B] p-0.5"
          role="group"
          aria-label="Choose storyboard layout preset"
        >
          {(
            [
              { id: '2x2', label: '2×2' },
              { id: '3x1', label: '3×1' },
              { id: 'carousel', label: 'PDF 5' },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setPreset(option.id)}
              aria-pressed={preset === option.id}
              className={`min-h-[30px] rounded px-2 font-mono text-[11px] transition-colors cursor-pointer ${
                preset === option.id
                  ? 'bg-[#0B2E24] text-[#00E676]'
                  : 'text-[#8FB0A3] hover:text-[#F4F9F6]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`mt-3 grid gap-2 ${gridClass}`}>
        {Array.from({ length: panelCount }, (_, idx) => (
          <div
            key={`${preset}-${idx}`}
            className="flex aspect-[4/3] flex-col justify-between rounded-md border border-[rgba(0,230,118,0.22)] bg-[#07221B] p-2"
          >
            <span className="font-mono text-[10px] text-[#8FB0A3] tabular-nums">
              0{idx + 1}
            </span>
            <div className="space-y-1">
              <div className="h-1 w-3/4 rounded-sm bg-[#00E676]/45" />
              <div className="h-1 w-1/2 rounded-sm bg-[#8FB0A3]/35" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[rgba(0,230,118,0.14)] pt-2.5 font-mono text-[11px] text-[#8FB0A3]">
        <span className="inline-flex items-center gap-1 text-[#F4F9F6]">
          <ImageIcon className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
          PNG
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1 text-[#F4F9F6]">
          <FolderArchive className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
          ZIP
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1 text-[#F4F9F6]">
          <FileText className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
          LinkedIn PDF
        </span>
      </div>
    </div>
  );
};

const MissedCallInteractivePreview: React.FC = () => {
  const [phase, setPhase] = useState<'missed' | 'replied'>('replied');

  return (
    <div className="rounded-lg bg-[#041812] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8FB0A3]">
          <Smartphone className="h-3.5 w-3.5 text-[#00E676]" aria-hidden="true" />
          <span>Native SIM flow</span>
        </span>
        <div
          className="inline-flex gap-1 rounded-md bg-[#07221B] p-0.5"
          role="group"
          aria-label="Simulate missed call auto-reply state"
        >
          <button
            type="button"
            onClick={() => setPhase('missed')}
            aria-pressed={phase === 'missed'}
            className={`min-h-[30px] rounded px-2 font-mono text-[11px] transition-colors cursor-pointer ${
              phase === 'missed'
                ? 'bg-[#0B2E24] text-[#FF3B5C]'
                : 'text-[#8FB0A3] hover:text-[#F4F9F6]'
            }`}
          >
            Missed
          </button>
          <button
            type="button"
            onClick={() => setPhase('replied')}
            aria-pressed={phase === 'replied'}
            className={`min-h-[30px] rounded px-2 font-mono text-[11px] transition-colors cursor-pointer ${
              phase === 'replied'
                ? 'bg-[#0B2E24] text-[#00E676]'
                : 'text-[#8FB0A3] hover:text-[#F4F9F6]'
            }`}
          >
            Auto-SMS
          </button>
        </div>
      </div>

      {phase === 'missed' ? (
        <div className="mt-3 rounded-md border border-[rgba(255,59,92,0.35)] bg-[#FF3B5C]/10 p-3 text-xs">
          <div className="flex items-start gap-2.5">
            <PhoneMissed
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B5C]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#FF3B5C]">
                Missed business call detected
              </p>
              <p className="mt-0.5 text-[#8FB0A3]">
                Front desk busy — handset triggers cooldown check before reply.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3 rounded-md border border-[rgba(0,230,118,0.3)] bg-[#00E676]/10 p-3 text-xs">
          <div className="flex items-start gap-2.5">
            <MessageSquare
              className="mt-0.5 h-4 w-4 shrink-0 text-[#00E676]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#00E676]">
                Sent via business SIM (no server)
              </p>
              <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#F4F9F6]">
                &ldquo;Sorry we missed your call. Reply here or message our desk
                on WhatsApp for bookings &amp; timings.&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="mt-3 border-t border-[rgba(0,230,118,0.14)] pt-2.5 font-mono text-[11px] text-[#8FB0A3]">
        On-device trigger · Cooldown guard · Zero cloud bill
      </p>
    </div>
  );
};

export const FlagshipProducts: React.FC<FlagshipProductsProps> = ({
  onOpenMissedCallDrawer,
  onAddToScope,
}) => {
  const [activeTab, setActiveTab] = useState<ProductTabId>('all');

  const visibleProducts =
    activeTab === 'all'
      ? FLAGSHIP_PRODUCTS
      : FLAGSHIP_PRODUCTS.filter((p) => p.id === activeTab);

  const renderPreview = (product: ProductItem) => {
    switch (product.id) {
      case 'zellon':
        return <ZellonInteractivePreview />;
      case 'vistaro':
        return <VistaroInteractivePreview />;
      case 'misscall':
        return <MissedCallInteractivePreview />;
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-b border-[rgba(0,230,118,0.14)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00E676]">
              01 · Flagship Products
            </p>
            <h2
              id="products-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#F4F9F6] sm:text-4xl"
            >
              Proprietary tools built from real client bottlenecks.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#8FB0A3]">
              Use our standalone products directly or ask us to wire them into
              your business workflow.
            </p>
          </div>

          {/* Interactive Product Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter flagship products"
            className="flex flex-wrap gap-1.5 rounded-lg bg-[#07221B] p-1 border border-[rgba(0,230,118,0.16)]"
          >
            {PRODUCT_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:px-3.5 ${
                    isSelected
                      ? 'bg-[#00E676] text-[#041812]'
                      : 'text-[#8FB0A3] hover:bg-[#0B2E24] hover:text-[#F4F9F6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            visibleProducts.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 lg:grid-cols-3'
          }`}
        >
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="flex h-full flex-col rounded-xl border border-[rgba(0,230,118,0.2)] bg-[#07221B] p-6 transition-colors duration-200 hover:bg-[#0B2E24] animate-soft-in"
            >
              {/* Unboxed Metadata Line */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#8FB0A3]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#10B981]">{product.domainLabel}</span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold text-[#F4F9F6]">
                  {product.name}
                </h3>
                {product.pricingNote && (
                  <span className="shrink-0 font-mono text-xs font-medium text-[#FFD400] tabular-nums">
                    {product.pricingNote}
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#8FB0A3]">
                {product.summary}
              </p>

              {/* Interactive Product UI Mockup */}
              <div className="mt-5">{renderPreview(product)}</div>

              {/* Deliverables / Capabilities */}
              <ul className="mt-5 space-y-2 text-sm text-[#F4F9F6]">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00E676]"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] leading-snug text-[#D6E6DF]">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <p className="mb-3 font-mono text-[11px] text-[#8FB0A3]">
                  {product.secondaryNote}
                </p>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  {product.externalUrl ? (
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00E676] px-4 py-2.5 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981]"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenMissedCallDrawer}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00E676] px-4 py-2.5 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981] cursor-pointer"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onAddToScope(product.id)}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-[rgba(0,230,118,0.2)] px-3.5 py-2.5 text-xs font-medium text-[#F4F9F6] transition-colors hover:bg-[#041812] cursor-pointer"
                  >
                    Add to Scope
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
