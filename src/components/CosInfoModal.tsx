import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Code2,
  Gamepad2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { APP_VERSION, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';

interface CosInfoModalProps {
  activeTab: InfoModalTab | null;
  language: Language;
  onClose: () => void;
}

/**
 * CosInfoModal — Focused COS Launcher Floating Window:
 * - Opens directly to Acerca de or Preguntas Frecuentes without redundant title bar or sidebar.
 * - Mounts on demand and unmounts after the 240ms close fade (no idle GPU layers).
 */
export function CosInfoModal({
  activeTab,
  language,
  onClose,
}: CosInfoModalProps) {
  const isOpen = activeTab !== null;
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isEntered, setIsEntered] = useState(false);

  const [prevActiveTab, setPrevActiveTab] = useState<InfoModalTab | null>(activeTab);
  const [retainedTab, setRetainedTab] = useState<InfoModalTab>(activeTab ?? 'about');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const contentPaneRef = useRef<HTMLDivElement>(null);

  if (activeTab !== prevActiveTab) {
    if (activeTab !== null) {
      setRetainedTab(activeTab);
    }
    setPrevActiveTab(activeTab);
  }

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsEntered(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    } else {
      setIsEntered(false);
      const timer = window.setTimeout(() => {
        setShouldRender(false);
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (activeTab !== null && contentPaneRef.current) {
      contentPaneRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      root.style.paddingRight = `${scrollbarWidth}px`;
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined' || !shouldRender) return null;

  const displayedTab: InfoModalTab = activeTab ?? retainedTab;
  const ui = INFO_MODAL_COPY[language];
  const durationClass = isEntered ? 'duration-[280ms]' : 'duration-[240ms]';
  const pillarIcons = [Code2, ShieldCheck, Gamepad2];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={displayedTab === 'about' ? ui.about.title : ui.faq.title}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overscroll-contain bg-[#0B0F17]/74 transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
        isEntered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Modal Card — Direct Content View without Sidebar or COS Launcher Version Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[780px] max-h-[86dvh] flex flex-col rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.48)] overflow-hidden transition-transform ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isEntered ? 'translate-y-0 scale-100' : 'translate-y-2 scale-[0.97]'
        }`}
      >
        <div aria-hidden="true" className="shrink-0 h-[3px] w-full cos-gradient-bg" />

        {/* Clean Heading + Close Button */}
        <div className="shrink-0 px-5 sm:px-8 pt-5 sm:pt-7 pb-3 flex items-center justify-between gap-4">
          <h2 className="text-[23px] sm:text-[27px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-tight">
            {displayedTab === 'about' ? ui.about.title : ui.faq.title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeAria}
            className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447] shrink-0"
          >
            <X className="w-4.5 h-4.5" strokeWidth={2.4} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div
          ref={contentPaneRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-5 sm:px-8 pb-6 sm:pb-8 pt-1"
        >
          {displayedTab === 'about' && (
            <div key="tab-about" className="space-y-6">
              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.7] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {ui.about.body}
              </p>

              {/* 3 Core Principles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {ui.about.pillars.map((pillar, idx) => {
                  const Icon = pillarIcons[idx];
                  return (
                    <div
                      key={pillar}
                      className="rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] p-4 flex items-center gap-3"
                    >
                      <span className="w-10 h-10 rounded-[10px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={2.2} />
                      </span>
                      <span className="text-[15.5px] font-bold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                        {pillar}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1">
                <span className="inline-flex items-center h-9 px-3.5 rounded-[8px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] text-[15.5px] font-bold tabular-nums text-[#334155] dark:text-[#CBD5E1]">
                  COS Launcher v{APP_VERSION}
                </span>
              </div>
            </div>
          )}

          {displayedTab === 'faq' && (
            <div key="tab-faq" className="space-y-3.5">
              {ui.faq.items.map((item, idx) => {
                const isExpanded = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/75 border border-[#E2E8F0] dark:border-white/[0.12] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setOpenFaqIndex(isExpanded ? null : idx)}
                      className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3.5 cursor-pointer"
                    >
                      <span
                        className={`text-[16.5px] sm:text-[17.5px] leading-snug transition-colors ${
                          isExpanded
                            ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                            : 'font-bold text-[#182538] dark:text-[#F8FAFC]'
                        }`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#0284C7] dark:text-[#38BDF8] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : 'rotate-0'
                        }`}
                        strokeWidth={2.4}
                      />
                    </button>

                    <div
                      className="cos-accordion"
                      data-open={isExpanded ? 'true' : 'false'}
                      aria-hidden={!isExpanded}
                    >
                      <div>
                        <div className="px-4 sm:px-5 pb-5 pt-0.5 text-[15.5px] sm:text-[16.5px] leading-[1.68] font-medium text-[#334155] dark:text-[#CBD5E1]">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
