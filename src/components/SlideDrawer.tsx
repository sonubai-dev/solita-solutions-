import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface SlideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const SlideDrawer: React.FC<SlideDrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const nodeList =
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        const focusables: HTMLElement[] = [];
        for (let i = 0; i < nodeList.length; i += 1) {
          const el = nodeList.item(i);
          if (el && el.offsetParent !== null) {
            focusables.push(el);
          }
        }

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solita-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#020B08]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[rgba(0,230,118,0.2)] bg-[#07221B] text-[#F4F9F6] shadow-2xl animate-soft-in"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(0,230,118,0.2)] px-6 py-5 sm:px-7">
          <div className="min-w-0">
            <h2
              id="solita-drawer-title"
              className="text-lg font-semibold tracking-tight text-[#F4F9F6] sm:text-xl"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 font-mono text-xs text-[#8FB0A3]">{subtitle}</p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[rgba(0,230,118,0.2)] text-[#8FB0A3] transition-colors hover:bg-[#0B2E24] hover:text-[#F4F9F6] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">{children}</div>
      </div>
    </div>
  );
};
