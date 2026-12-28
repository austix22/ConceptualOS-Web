import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Code2,
  Coffee,
  ExternalLink,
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
          ? 'opacity-100 backdrop-blur-md bg-[#0D101D]/65 pointer-events-auto'
          : 'opacity-0 backdrop-blur-none bg-[#0D101D]/0 pointer-events-none'
      }`}
    >
      {/* Modal Card — Scale Morph ONLY on Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[920px] max-h-[88vh] flex flex-col rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.48)] overflow-hidden transition-[transform,opacity] ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
        }`}
      >
        {/* Window Title Bar */}
        <div className="shrink-0 h-14 px-4 sm:px-6 border-b border-[#E2E8F0] dark:border-white/[0.14] flex items-center justify-between gap-4 bg-[#F8FAFC] dark:bg-[#151B2B]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="./assets/aistudio/cos_app_icon_b6d6363e.png"
              alt=""
              aria-hidden="true"
              width={26}
              height={26}
              referrerPolicy="no-referrer"
              className="w-[26px] h-[26px] rounded-[7px] object-cover shrink-0 ring-1 ring-[#E2E8F0] dark:ring-white/15"
            />
            <h2 className="text-[18px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
              {ui.modalTitle}
            </h2>
            <span className="hidden sm:inline text-[12.5px] font-semibold tabular-nums text-[#334155] dark:text-[#CBD5E1]">
              · v{APP_VERSION}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeAria}
            className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C] shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={2.4} />
          </button>
        </div>

        {/* Window Body: COS Settings Sidebar + Scrollable Content Pane */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          {/* Left Sidebar (SettingsSidebarItem pattern: 38px height, 8px spacing, Accent Bolder Text) */}
          <aside className="shrink-0 md:w-[232px] border-b md:border-b-0 md:border-r border-[#E2E8F0] dark:border-white/[0.14] bg-[#F2F4F8]/65 dark:bg-[#0D101D]/45 p-3 sm:p-4">
            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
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
                    className={`cos-focus-ring relative h-[38px] px-3 rounded-[8px] inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 md:w-full text-left cursor-pointer transition-colors duration-180 ${
                      isSelected
                        ? 'bg-[#FFFFFF] dark:bg-[#1E2638] text-[#0284C7] dark:text-[#38BDF8] text-[14px] font-extrabold shadow-xs'
                        : 'bg-transparent text-[#334155] dark:text-[#CBD5E1] text-[13.5px] font-semibold hover:bg-[#FFFFFF]/70 dark:hover:bg-[#1E2638]/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`cos-sidebar-bar hidden md:block absolute left-1 top-2 bottom-2 w-[3px] rounded-full cos-gradient-bg ${
                        isSelected ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
                      }`}
                    />
                    <Icon className="w-4 h-4 shrink-0 md:ml-1" strokeWidth={2.2} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Content Pane */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7">
            {retainedTab === 'about' && (
              <div
                key="tab-about"
                className={`space-y-6 ${tabDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'}`}
              >
                <div>
                  <h3 className="text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                    {ui.about.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {ui.about.body}
                  </p>
                </div>

                {/* 3 Core Principles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ui.about.pillars.map((pillar, idx) => {
                    const Icon = pillarIcons[idx];
                    return (
                      <div
                        key={pillar}
                        className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/70 border border-[#E2E8F0] dark:border-white/[0.12] p-3.5 flex items-center gap-2.5"
                      >
                        <span className="w-8 h-8 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" strokeWidth={2.2} />
                        </span>
                        <span className="text-[13px] font-bold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                          {pillar}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={SOCIAL_LINKS.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cos-focus-ring inline-flex items-center gap-2 h-9 px-[14px] rounded-[8px] bg-[#0284C7] dark:bg-[#0EA5E9] text-white text-[13px] font-bold whitespace-nowrap transition-colors hover:bg-[#0369A1] dark:hover:bg-[#38BDF8]"
                  >
                    <span>{ui.about.downloadAction}</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.3} />
                  </a>
                  <span className="text-[12.5px] font-semibold tabular-nums text-[#334155] dark:text-[#CBD5E1]">
                    COS Launcher v{APP_VERSION} · Android 9.0+
                  </span>
                </div>
              </div>
            )}

            {retainedTab === 'support' && (
              <div
                key="tab-support"
                className={`space-y-6 ${tabDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'}`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="w-11 h-11 rounded-[10px] bg-[#EDE9FE] dark:bg-[#7C6CF6]/20 text-[#7C6CF6] inline-flex items-center justify-center shrink-0">
                    <Coffee className="w-5 h-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                      {ui.support.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] font-medium text-[#334155] dark:text-[#CBD5E1]">
                      {ui.support.body}
                    </p>
                  </div>
                </div>

                <div className="rounded-[12px] bg-[#F2F4F8] dark:bg-[#0D101D]/70 border border-[#E2E8F0] dark:border-white/[0.12] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                      ko-fi.com/austix
                    </p>
                    <p className="text-[12.5px] font-medium text-[#334155] dark:text-[#CBD5E1] mt-0.5">
                      {language === 'es'
                        ? 'Apoyo voluntario directo al desarrollador independiente.'
                        : 'Direct voluntary support for the independent developer.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={SOCIAL_LINKS.kofi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cos-focus-ring inline-flex items-center gap-2 h-9 px-[14px] rounded-[8px] bg-[#0284C7] dark:bg-[#0EA5E9] text-white text-[13px] font-bold whitespace-nowrap transition-colors hover:bg-[#0369A1] dark:hover:bg-[#38BDF8]"
                    >
                      <Coffee className="w-4 h-4" strokeWidth={2.2} />
                      <span>{ui.support.kofiCta}</span>
                    </a>

                    <a
                      href={SOCIAL_LINKS.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cos-focus-ring inline-flex items-center gap-1.5 h-9 px-[14px] rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[13px] font-bold whitespace-nowrap transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
                    >
                      <span>{ui.support.playCta}</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.3} />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {retainedTab === 'faq' && (
              <div
                key="tab-faq"
                className={`space-y-3 ${tabDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'}`}
              >
                <h3 className="text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-4">
                  {ui.faq.title}
                </h3>

                {ui.faq.items.map((item, idx) => {
                  const isExpanded = openFaqIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-[10px] bg-[#F2F4F8]/80 dark:bg-[#0D101D]/65 border border-[#E2E8F0] dark:border-white/[0.12] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setOpenFaqIndex(isExpanded ? null : idx)}
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span
                          className={`text-[14px] leading-snug transition-colors ${
                            isExpanded
                              ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                              : 'font-bold text-[#182538] dark:text-[#F8FAFC]'
                          }`}
                        >
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8] transition-transform duration-200 ${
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
                          <div className="px-4 pb-4 pt-0.5 text-[13.5px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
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
