import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Code2,
  Coffee,
  FileText,
  Gamepad2,
  HelpCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { APP_VERSION, SOCIAL_LINKS, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';

interface CosInfoModalProps {
  activeTab: InfoModalTab | null;
  language: Language;
  onChangeTab: (tab: InfoModalTab) => void;
  onClose: () => void;
}

/**
 * CosInfoModal — Unified COS Launcher Floating Window (§5 mandatory choreography):
 * - Permanently mounted; retains last active tab content during 260ms exit fade.
 * - Fullscreen scrim + backdrop blur fades over 320ms open / 260ms close (no scale on scrim).
 * - Scale morph (0.96 -> 1.0 open / 1.0 -> 0.96 close) applies strictly to the modal card.
 * - Uses official COS SettingsSidebarItem pattern (38px height, 8px radius, 8px spacing, Accent Bolder Text).
 */
export function CosInfoModal({
  activeTab,
  language,
  onChangeTab,
  onClose,
}: CosInfoModalProps) {
  const isOpen = activeTab !== null;
  const [retainedTab, setRetainedTab] = useState<InfoModalTab>('about');
  const [tabDir, setTabDir] = useState<'next' | 'prev'>('next');
  const prevTabRef = useRef<InfoModalTab>('about');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const TAB_ORDER: Record<InfoModalTab, number> = {
    about: 0,
    support: 1,
    faq: 2,
  };

  useEffect(() => {
    if (activeTab !== null) {
      if (activeTab !== prevTabRef.current) {
        setTabDir(TAB_ORDER[activeTab] >= TAB_ORDER[prevTabRef.current] ? 'next' : 'prev');
        prevTabRef.current = activeTab;
      }
      setRetainedTab(activeTab);
    }
  }, [activeTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const ui = INFO_MODAL_COPY[language];
  const durationClass = isOpen ? 'duration-[320ms]' : 'duration-[260ms]';

  const navItems: Array<{ id: InfoModalTab; label: string; icon: typeof FileText }> = [
    { id: 'about', label: ui.tabs.about, icon: FileText },
    { id: 'support', label: ui.tabs.support, icon: Coffee },
    { id: 'faq', label: ui.tabs.faq, icon: HelpCircle },
  ];

  const pillarIcons = [Code2, ShieldCheck, Gamepad2];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      aria-label={ui.modalTitle}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 transition-[opacity,backdrop-filter] ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
        isOpen
          ? 'opacity-100 backdrop-blur-md bg-[#101216]/70 pointer-events-auto'
          : 'opacity-0 backdrop-blur-none bg-[#101216]/0 pointer-events-none'
      }`}
    >
      {/* Modal Card — Scale Morph ONLY on Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[1060px] min-h-[400px] sm:min-h-[540px] max-h-[90vh] flex flex-col rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.48)] overflow-hidden transition-[transform,opacity] ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
        }`}
      >
        <div aria-hidden="true" className="shrink-0 h-[3px] w-full cos-gradient-flow" />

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
          {/* Left Sidebar (SettingsSidebarItem pattern: 44px height, 8px radius, 14px gap so rings never collide) */}
          <aside className="shrink-0 md:w-[270px] border-b md:border-b-0 md:border-r border-[#E2E8F0] dark:border-white/[0.14] bg-[#E7ECF3]/65 dark:bg-[#101216]/60 p-4 sm:p-5">
            <nav className="flex md:flex-col gap-3.5 overflow-x-auto md:overflow-visible p-1">
              {navItems.map((tab) => {
                const Icon = tab.icon;
                const isSelected = retainedTab === tab.id;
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
          <div className="flex-1 overflow-y-auto p-5 sm:p-8 md:p-9">
            {retainedTab === 'about' && (
              <div
                key="tab-about"
                className={`space-y-6 ${tabDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'}`}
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

            {retainedTab === 'support' && (
              <div
                key="tab-support"
                className={`space-y-6 ${tabDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'}`}
              >
                <div className="flex items-start gap-4">
                  <span className="w-12 h-12 rounded-[10px] bg-[#EDE9FE] dark:bg-[#7C6CF6]/20 text-[#7C6CF6] inline-flex items-center justify-center shrink-0">
                    <Coffee className="w-6 h-6" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="text-[25px] sm:text-[28px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                      {ui.support.title}
                    </h3>
                    <p className="mt-3 text-[17px] sm:text-[17.5px] leading-[1.7] font-medium text-[#334155] dark:text-[#CBD5E1]">
                      {ui.support.body}
                    </p>
                  </div>
                </div>

                <div className="rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[17.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                      ko-fi.com/austix
                    </p>
                    <p className="text-[15.5px] font-medium text-[#334155] dark:text-[#CBD5E1] mt-1">
                      {language === 'es'
                        ? 'Apoyo voluntario directo al desarrollador independiente.'
                        : 'Direct voluntary support for the independent developer.'}
                    </p>
                  </div>

                  <a
                    href={SOCIAL_LINKS.kofi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cos-focus-ring inline-flex items-center gap-2.5 h-11 px-5 rounded-[10px] cos-gradient-bg text-white text-[16px] font-bold whitespace-nowrap transition-[transform,filter] duration-180 hover:-translate-y-0.5"
                  >
                    <span aria-hidden="true" className="cos-btn-sheen-track" />
                    <Coffee className="w-4.5 h-4.5" strokeWidth={2.2} />
                    <span>{ui.support.kofiCta}</span>
                  </a>
                </div>
              </div>
            )}

            {retainedTab === 'faq' && (
              <div
                key="tab-faq"
                className={`space-y-3.5 ${tabDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'}`}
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
