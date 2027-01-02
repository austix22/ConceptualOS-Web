import { useCallback, useEffect, useState } from 'react';
import { CosAuroraBackground } from './components/CosAuroraBackground';
import { CosDockModulesSection } from './components/CosDockModulesSection';
import { CosFooter } from './components/CosFooter';
import { CosHeader } from './components/CosHeader';
import { CosHeroShowcase } from './components/CosHeroShowcase';
import { CosHubOverlaySection } from './components/CosHubOverlaySection';
import { CosInfoModal } from './components/CosInfoModal';
import { CosInfoSection } from './components/CosInfoSection';
import { CosKeyPillarsSection } from './components/CosKeyPillarsSection';
import { CosKofiModal } from './components/CosKofiModal';
import type { Language, ThemeMode } from './data/content';
import type { InfoModalTab } from './data/info';
import { resolveModuleAlias, type ModuleId } from './data/modules';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('cos-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('cos-lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'es';
}

function parseModuleFromHash(): ModuleId | null {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return resolveModuleAlias(raw);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedDockModule, setSelectedDockModule] = useState<ModuleId>(
    () => parseModuleFromHash() ?? 'novedades'
  );
  const [infoModalTab, setInfoModalTab] = useState<InfoModalTab | null>(null);
  const [isKofiModalOpen, setIsKofiModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('cos-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'en'
        ? 'COS Launcher — Your Console Experience on Android'
        : 'COS Launcher — Tu experiencia de consola en Android';
    try {
      localStorage.setItem('cos-lang', language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseModuleFromHash();
      if (next !== null) {
        setSelectedDockModule(next);
        document.getElementById('dock')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateHome = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', '#/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#F2F4F8] dark:bg-[#101216] text-[#182538] dark:text-[#F8FAFC] transition-colors duration-260">
      {/* COS Aurora Silk Ribbons & Atmospheric Horizon Background */}
      <CosAuroraBackground
        theme={theme}
        paused={infoModalTab !== null || isKofiModalOpen}
      />

      {/* Edge-to-Edge Header */}
      <CosHeader
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenKofiModal={() => setIsKofiModalOpen(true)}
        onNavigateHome={navigateHome}
      />

      {/* Clean Single-Page Interactive Landing Flow */}
      <main className="relative z-10 flex-1 overflow-x-clip">
        <CosHeroShowcase language={language} />
        <CosDockModulesSection
          language={language}
          selectedId={selectedDockModule}
          onSelectModule={setSelectedDockModule}
        />
        <CosHubOverlaySection language={language} />
        <CosKeyPillarsSection language={language} />
        <CosInfoSection
          language={language}
          onOpenInfoModal={setInfoModalTab}
        />
      </main>

      {/* Clean Footer */}
      <CosFooter language={language} onOpenInfoModal={setInfoModalTab} />

      {/* Unified Floating Info Window (Acerca de · Apoya el proyecto · FAQ) */}
      <CosInfoModal
        activeTab={infoModalTab}
        language={language}
        onChangeTab={setInfoModalTab}
        onClose={() => setInfoModalTab(null)}
      />

      {/* Dedicated Ko-fi Support Window */}
      <CosKofiModal
        isOpen={isKofiModalOpen}
        language={language}
        onClose={() => setIsKofiModalOpen(false)}
      />
    </div>
  );
}
