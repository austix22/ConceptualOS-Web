import { useCallback, useEffect, useState } from 'react';
import { CosAnimatedDotGrid } from './components/CosAnimatedDotGrid';
import { CosDockModulesSection } from './components/CosDockModulesSection';
import { CosFooter } from './components/CosFooter';
import { CosHeader } from './components/CosHeader';
import { CosHeroShowcase } from './components/CosHeroShowcase';
import { CosHubOverlaySection } from './components/CosHubOverlaySection';
import { CosInfoModal } from './components/CosInfoModal';
import { CosInfoSection } from './components/CosInfoSection';
import { CosKeyPillarsSection } from './components/CosKeyPillarsSection';
import { CosModulePage } from './components/CosModulePage';
import type { Language, ThemeMode } from './data/content';
import type { InfoModalTab } from './data/info';
import { getModuleById, MODULE_IDS, type ModuleId } from './data/modules';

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
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if ((MODULE_IDS as string[]).includes(raw)) {
    return raw as ModuleId;
  }
  return null;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [activeModuleId, setActiveModuleId] = useState<ModuleId | null>(() =>
    parseModuleFromHash()
  );
  const [returnedFromModule, setReturnedFromModule] = useState(false);
  const [infoModalTab, setInfoModalTab] = useState<InfoModalTab | null>(null);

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
        ? 'COS Launcher — Your Android Gaming Experience'
        : 'COS Launcher — Tu experiencia de juego en Android';
    try {
      localStorage.setItem('cos-lang', language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseModuleFromHash();
      setReturnedFromModule((prev) => (next === null ? true : prev));
      setActiveModuleId(next);
      if (next !== null) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToModule = useCallback((id: ModuleId) => {
    setReturnedFromModule(false);
    setActiveModuleId(id);
    if (window.location.hash !== `#/${id}`) {
      window.history.pushState(null, '', `#/${id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHome = useCallback(() => {
    setReturnedFromModule(true);
    setActiveModuleId(null);
    if (window.location.hash) {
      window.history.pushState(null, '', '#/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeModule = getModuleById(activeModuleId);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#F2F4F8] dark:bg-[#0D101D] text-[#182538] dark:text-[#F8FAFC] transition-colors duration-260">
      {/* Official COS Launcher Animated Aurora Wave Dot Grid */}
      <CosAnimatedDotGrid theme={theme} />

      {/* Edge-to-Edge Header */}
      <CosHeader
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigateHome={navigateHome}
      />

      {/* Main Route View: Landing Page OR Dedicated Module Page */}
      <main className="relative z-10 flex-1">
        {activeModule ? (
          <CosModulePage
            moduleItem={activeModule}
            language={language}
            onBackHome={navigateHome}
            onSelectModule={navigateToModule}
          />
        ) : (
          <div className={returnedFromModule ? 'cos-morph-back' : ''}>
            <CosHeroShowcase
              language={language}
              onOpenInfoModal={setInfoModalTab}
            />
            <CosKeyPillarsSection language={language} />
            <CosHubOverlaySection language={language} />
            <CosDockModulesSection
              language={language}
              onSelectModule={navigateToModule}
            />
            <CosInfoSection
              language={language}
              onOpenInfoModal={setInfoModalTab}
            />
          </div>
        )}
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
    </div>
  );
}
