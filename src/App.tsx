/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Button } from './components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/Card';
import { ShieldCheck, Activity, Globe, Languages } from 'lucide-react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Language, translations } from './i18n/translations';
import { AcceleratorForm } from './components/AcceleratorForm';
import { TranslationDashboard } from './components/TranslationDashboard';
import { DigitalizationFramework } from './components/DigitalizationFramework';
import { DigitalTwinDashboard } from './components/DigitalTwinDashboard';
import { ApiArchitectureViewer } from './components/ApiArchitectureViewer';
import { Logo } from './components/ui/Logo';
import { AnimatedLogo } from './components/ui/AnimatedLogo';

// 1. Define the state shape
interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// 2. Create the context
const AppContext = createContext<AppState | undefined>(undefined);

// 3. Create a provider component
function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      // Apply dark class to HTML element for Tailwind dark mode
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newTheme;
    });
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}

// 4. Custom hook to use the context
export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

// Language Switcher Component
function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  
  return (
    <div className="relative group">
      <Button variant="ghost" size="sm" className="flex items-center gap-2">
        <Languages className="w-4 h-4" />
        <span className="hidden sm:inline">{translations[language].name}</span>
      </Button>
      <div className="absolute top-full end-0 mt-1 w-32 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        {(Object.keys(translations) as Language[]).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`w-full text-start px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors ${language === lang ? 'text-kkm-blue-light font-medium' : 'text-slate-700 dark:text-slate-300'}`}
          >
            {translations[lang].name}
          </button>
        ))}
      </div>
    </div>
  );
}

// 5. Main Content Component
function MainLayout() {
  const { theme, toggleTheme } = useAppContext();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-200">
      {/* Header with Navigation */}
      <header className="border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-8">
          <Logo variant="horizontal" />
          <nav className="hidden md:flex gap-6 ms-8">
            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-kkm-blue-light dark:hover:text-kkm-blue-light transition-colors">{t('nav.ecosystem')}</a>
            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-kkm-blue-light dark:hover:text-kkm-blue-light transition-colors">{t('nav.accelerator')}</a>
            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-kkm-blue-light dark:hover:text-kkm-blue-light transition-colors">{t('nav.investor')}</a>
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <LanguageSwitcher />
          <Button variant="ghost" size="sm" onClick={toggleTheme} className="hidden sm:inline-flex">
            {theme === 'light' ? t('theme.dark') : t('theme.light')}
          </Button>
          <Button variant="primary" size="sm">
            {t('auth.signin')}
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 w-full max-w-7xl mx-auto space-y-24">
        
        <section className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-semibold mb-6 tracking-tight text-[#002855] dark:text-white leading-tight">
              {t('hero.title')}
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="mt-8 flex gap-4">
              <Button variant="primary" size="lg">Explore Ecosystem</Button>
              <Button variant="outline" size="lg">Partner Login</Button>
            </div>
          </div>
          <div className="w-full max-w-md flex-shrink-0">
            {/* Animated Logo Hero Placement */}
            <div className="relative w-full aspect-square max-w-[400px] mx-auto">
              <div className="absolute inset-0 bg-kkm-blue-light/5 dark:bg-kkm-blue-light/10 rounded-full blur-3xl" />
              <AnimatedLogo className="w-full h-full relative z-10" />
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature Card 1 */}
            <Card>
              <CardHeader>
                <ShieldCheck className="w-8 h-8 text-kkm-blue-dark mb-2" />
                <CardTitle>{t('card.security.title')}</CardTitle>
                <CardDescription>{t('card.security.desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t('card.security.content')}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">{t('card.security.btn')}</Button>
              </CardFooter>
            </Card>

            {/* Feature Card 2 */}
            <Card>
              <CardHeader>
                <Globe className="w-8 h-8 text-kkm-blue-light mb-2" />
                <CardTitle>{t('card.i18n.title')}</CardTitle>
                <CardDescription>{t('card.i18n.desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t('card.i18n.content')}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full">{t('card.i18n.btn')}</Button>
              </CardFooter>
            </Card>

            {/* Feature Card 3 */}
            <Card>
              <CardHeader>
                <Activity className="w-8 h-8 text-kkm-orange mb-2" />
                <CardTitle>{t('card.data.title')}</CardTitle>
                <CardDescription>{t('card.data.desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t('card.data.content')}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="primary" className="w-full">{t('card.data.btn')}</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Phase 5.1: Digitalization Framework */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 5.1: KKM Digitalization Framework</h3>
            <p className="text-slate-600 dark:text-slate-400">The synergy between traditional EPCM services and our 4 proprietary tech products.</p>
          </div>
          <DigitalizationFramework />
        </section>

        {/* Phase 6.1: Digital Twin Dashboard */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 6.1: Organizational Digital Twin</h3>
            <p className="text-slate-600 dark:text-slate-400">Real-time telemetry ingestion from Gmel, Gilt, and Gnova sensors into the central Event Ledger.</p>
          </div>
          <DigitalTwinDashboard />
        </section>

        {/* Phase 7.1: API Architecture Viewer */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 7.1: System Architecture & API Specs</h3>
            <p className="text-slate-600 dark:text-slate-400">Interactive documentation for the KKM Digital Ecosystem backend topology and frontend component standards.</p>
          </div>
          <ApiArchitectureViewer />
        </section>

        {/* Phase 2.1: Accelerator Form Integration */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 2.1: Accelerator Portal</h3>
            <p className="text-slate-600 dark:text-slate-400">Secure ingestion of startup applications with multilingual support.</p>
          </div>
          <AcceleratorForm />
        </section>

        {/* Phase 4.1: HITL Translation Dashboard */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16 pb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 4.1: Internal Management Systems</h3>
            <p className="text-slate-600 dark:text-slate-400">Human-in-the-Loop (HITL) Translation Approval Dashboard.</p>
          </div>
          <TranslationDashboard />
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">
          <Logo variant="vertical" className="mb-8" />
          <p className="text-sm text-slate-500 max-w-md">
            Pioneering the future of Engineering, Procurement, and Construction Management through advanced AI, Digital Twins, and global logistics optimization.
          </p>
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-zinc-800 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} K.K.M. International. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-kkm-blue-light transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-kkm-blue-light transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-kkm-blue-light transition-colors">ISO 27001 Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// 6. Root App Component
export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </LanguageProvider>
  );
}
