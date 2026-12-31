import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Code2,
  FileText,
  Gamepad2,
  HelpCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { APP_VERSION, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';

interface CosInfoModalProps {
  activeTab: InfoModalTab | null;
  language: Language;
  onChangeTab: (tab: InfoModalTab) => void;
  onClose: () => void;
}

const TAB_ORDER: Record<InfoModalTab, number> = {
  about: 0,
  faq: 1,
};

/**
 * CosInfoModal — Unified COS Launcher Floating Window:
 * - Mounts on demand and unmounts after the 240ms close fade (no idle GPU layers).
 * - Scrim uses solid translucent tint (no backdrop-filter over animated canvas to avoid GPU black-tile glitches).
 * - Synchronous tab direction tracking so switching Acerca de <-> Preguntas Frecuentes morphs smoothly on frame 1.
 */
export function CosInfoModal({
  activeTab,
  language,
  onChangeTab,
  onClose,
}: CosInfoModalProps) {
  const isOpen = activeTab !== null;
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isEntered, setIsEntered] = useState(false);

  const [prevActiveTab, setPrevActiveTab] = useState<InfoModalTab | null>(activeTab);
  const [retainedTab, setRetainedTab] = useState<InfoModalTab>(activeTab ?? 'about');
  const [tabDir, setTabDir] = useState<'next' | 'prev' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const contentPaneRef = useRef<HTMLDivElement>(null);

  if (activeTab !== prevActiveTab) {
    if (activeTab !== null && prevActiveTab !== null) {
      setTabDir(TAB_ORDER[activeTab] >= TAB_ORDER[prevActiveTab] ? 'next' : 'prev');
    } else {
      setTabDir(null);
    }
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

  const navItems: Array<{ id: InfoModalTab; label: string; icon: typeof FileText }> = [
    { id: 'about', label: ui.tabs.about, icon: FileText },
    { id: 'faq', label: ui.tabs.faq, icon: HelpCircle },
  ];

  const pillarIcons = [Code2, ShieldCheck, Gamepad2];
  const tabMorphClass =
    tabDir === 'next' ? 'cos-morph-next' : tabDir === 'prev' ? 'cos-morph-prev' : '';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.modalTitle}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overscroll-contain bg-[#0B0F17]/74 transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
        isEntered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Modal Card — Steady Height & Clean Transform */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[1060px] h-[min(600px,86dvh)] flex flex-col rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.48)] overflow-hidden transition-transform ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isEntered ? 'translate-y-0 scale-100' : 'translate-y-2 scale-[0.97]'
        }`}
      >
        <div aria-hidden="true" className="shrink-0 h-[3px] w-full cos-gradient-bg" />

        {/* Window Title Bar */}
        <div className="shrink-0 h-15 px-5 sm:px-7 border-b border-[#E2E8F0] dark:border-white/[0.14] flex items-center justify-between gap-4 bg-[#F8FAFC] dark:bg-[#14171D]">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="./assets/aistudio/cos_app_icon_b6d6363e.png"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-[8px] object-cover shrink-0 ring-1 ring-[#E2E8F0] dark:ring-white/15"
            />
            <h2 className="text-[19.5px] sm:text-[21px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
              {ui.modalTitle}
            </h2>
            <span className="hidden sm:inline text-[15.5px] font-semibold tabular-nums text-[#334155] dark:text-[#CBD5E1]">
              · v{APP_VERSION}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeAria}
            className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447] shrink-0"
          >
            <X className="w-4.5 h-4.5" strokeWidth={2.4} />
          </button>
        </div>

        {/* Window Body: COS Settings Sidebar + Scrollable Content Pane */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          {/* Left Sidebar */}
          <aside className="shrink-0 md:w-[270px] border-b md:border-b-0 md:border-r border-[#E2E8F0] dark:border-white/[0.14] bg-[#E7ECF3]/65 dark:bg-[#101216]/60 p-3.5 sm:p-5">
            <nav className="flex flex-wrap md:flex-col gap-3 md:gap-3.5 p-1">
              {navItems.map((tab) => {
                const Icon = tab.icon;
                const isSelected = displayedTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onChangeTab(tab.id)}
                    data-focused={isSelected ? 'true' : 'false'}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`cos-focus-ring relative h-[44px] px-4 rounded-[8px] inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 md:w-full text-left cursor-pointer transition-colors duration-180 ${
                      isSelected
                        ? 'bg-[#FFFFFF] dark:bg-[#181B21] text-[#0284C7] dark:text-[#38BDF8] text-[16px] font-extrabold shadow-xs'
                        : 'bg-transparent text-[#334155] dark:text-[#CBD5E1] text-[15.5px] font-semibold hover:bg-[#FFFFFF]/70 dark:hover:bg-[#181B21]/70'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`cos-sidebar-bar hidden md:block absolute left-1 top-2 bottom-2 w-[3px] rounded-full cos-gradient-bg ${
                        isSelected ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
                      }`}
                    />
                    <Icon className="w-[18px] h-[18px] shrink-0 md:ml-1" strokeWidth={2.2} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Content Pane */}
          <div
            ref={contentPaneRef}
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-5 sm:p-8 md:p-9"
          >
            {displayedTab === 'about' && (
              <div
                key="tab-about"
                className={`space-y-6 ${tabMorphClass}`}
              >
                <div>
                  <h3 className="text-[25px] sm:text-[28px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                    {ui.about.title}
                  </h3>
                  <p className="mt-3.5 text-[17px] sm:text-[17.5px] leading-[1.7] font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {ui.about.body}
                  </p>
                </div>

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

                <div className="pt-2">
                  <span className="inline-flex items-center h-9 px-3.5 rounded-[8px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] text-[15.5px] font-bold tabular-nums text-[#334155] dark:text-[#CBD5E1]">
                    COS Launcher v{APP_VERSION}
                  </span>
                </div>
              </div>
            )}

            {displayedTab === 'faq' && (
              <div
                key="tab-faq"
                className={`space-y-3.5 ${tabMorphClass}`}
              >
                <h3 className="text-[25px] sm:text-[28px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-5">
                  {ui.faq.title}
                </h3>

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
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-3.5 cursor-pointer"
                      >
                        <span
                          className={`text-[17px] sm:text-[17.5px] leading-snug transition-colors ${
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
                          <div className="px-5 pb-5 pt-0.5 text-[16px] sm:text-[16.5px] leading-[1.68] font-medium text-[#334155] dark:text-[#CBD5E1]">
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
      </div>
    </div>,
    document.body
  );
}
