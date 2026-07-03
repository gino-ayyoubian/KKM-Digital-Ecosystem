/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Button } from './components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/Card';
import { ShieldCheck, Activity, Globe, Languages, X, CheckCircle2, AlertCircle, Info, Search, ChevronRight, Home } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Language, translations } from './i18n/translations';
import { AcceleratorForm } from './components/AcceleratorForm';
import { TranslationDashboard } from './components/TranslationDashboard';
import { DigitalizationFramework } from './components/DigitalizationFramework';
import { DigitalTwinDashboard } from './components/DigitalTwinDashboard';
import { ApiArchitectureViewer } from './components/ApiArchitectureViewer';
import { Logo } from './components/ui/Logo';
import { AnimatedLogo } from './components/ui/AnimatedLogo';
import { SSOLoginModal } from './components/SSOLoginModal';
import { Input } from './components/ui/Input';
import { ComplianceAuditDashboard } from './components/ComplianceAuditDashboard';
import { PerformanceDashboard } from './components/PerformanceDashboard';
import { SupplyChainMap } from './components/SupplyChainMap';
import { BimViewer } from './components/BimViewer';
import { DocumentVault } from './components/DocumentVault';

// Toast types
export interface ToastOptions {
  message: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
}

// 1. Define the state shape
interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  showToast: (options: ToastOptions) => void;
}

// 2. Create the context
const AppContext = createContext<AppState | undefined>(undefined);

// 3. Create a provider component
function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [toast, setToast] = useState<(ToastOptions & { id: number }) | null>(null);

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

  const showToast = useCallback((options: ToastOptions) => {
    const id = Date.now();
    setToast({ ...options, id });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, options.duration || 4000);
  }, []);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, showToast }}>
      {children}
      
      {/* Global Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="fixed bottom-6 right-6 z-[200] flex items-center gap-3 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 shadow-xl rounded-xl p-4 max-w-sm"
          >
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />}
            {(toast.type === 'info' || !toast.type) && <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />}
            
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{toast.message}</p>
            
            <button 
              onClick={() => setToast(null)}
              className="ml-4 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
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
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-200">
      <SSOLoginModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      
      {/* Header with Navigation */}
      <header className="border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-8 flex-1">
          <Logo variant="horizontal" />
          <nav className="hidden lg:flex gap-6 ms-8">
            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-kkm-blue-light dark:hover:text-kkm-blue-light transition-colors">{t('nav.ecosystem')}</a>
            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-kkm-blue-light dark:hover:text-kkm-blue-light transition-colors">{t('nav.accelerator')}</a>
            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-kkm-blue-light dark:hover:text-kkm-blue-light transition-colors">{t('nav.investor')}</a>
          </nav>
        </div>
        <div className="flex items-center gap-4 flex-1 justify-end">
          <div className="hidden md:flex relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input type="text" placeholder="Search across KKM Ecosystem..." className="pl-9 bg-slate-50 dark:bg-zinc-950 border-slate-200 dark:border-zinc-800 focus:bg-white dark:focus:bg-zinc-900 transition-colors" />
          </div>
          <LanguageSwitcher />
          <Button variant="ghost" size="sm" onClick={toggleTheme} className="hidden sm:inline-flex shrink-0">
            {theme === 'light' ? t('theme.dark') : t('theme.light')}
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsAuthOpen(true)} className="shrink-0">
            {t('auth.signin')}
          </Button>
        </div>
      </header>

      {/* Breadcrumbs Navigation */}
      <div className="bg-white/50 dark:bg-zinc-900/50 border-b border-slate-200/50 dark:border-zinc-800/50 px-6 py-2 backdrop-blur-sm sticky top-[73px] z-40">
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors flex items-center gap-1">
            <Home className="w-4 h-4" />
            <span className="sr-only">Home</span>
          </a>
          <ChevronRight className="w-4 h-4 opacity-50" />
          <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors">Digital Ecosystem</a>
          <ChevronRight className="w-4 h-4 opacity-50" />
          <span className="text-slate-800 dark:text-slate-200 font-medium">Overview</span>
        </nav>
      </div>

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
              <Button variant="outline" size="lg" onClick={() => setIsAuthOpen(true)}>Partner Login</Button>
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
                <Button variant="outline" className="w-full" onClick={() => setIsAuthOpen(true)}>{t('card.security.btn')}</Button>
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

        {/* Phase 8.1: ISO 27001 Compliance Dashboard */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 8.1: ISO 27001 Compliance Center</h3>
            <p className="text-slate-600 dark:text-slate-400">Real-time audit tracking and security posture monitoring.</p>
          </div>
          <ComplianceAuditDashboard />
        </section>

        {/* Phase 8.2: Ecosystem Performance Metrics */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 8.2: Ecosystem Performance Metrics</h3>
            <p className="text-slate-600 dark:text-slate-400">System uptime, API response times, and concurrent user tracking.</p>
          </div>
          <PerformanceDashboard />
        </section>

        {/* Phase 9.1: Gilt Global Logistics */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 9.1: Gilt Logistics Network</h3>
            <p className="text-slate-600 dark:text-slate-400">Interactive visualization of simulated global shipping and anomalies.</p>
          </div>
          <SupplyChainMap />
        </section>

        {/* Phase 9.2: Gnova BIM Environment */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 9.2: Gnova BIM Viewer</h3>
            <p className="text-slate-600 dark:text-slate-400">Simulating a 3D architecture view with layer controls and clash detection.</p>
          </div>
          <BimViewer />
        </section>

        {/* Phase 9.3: KKM-IEH Document Vault */}
        <section className="border-t border-slate-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-[#002855] dark:text-white mb-2">Phase 9.3: KKM-IEH Secure Vault</h3>
            <p className="text-slate-600 dark:text-slate-400">Document tracking with ISO 27001 Access Control List (ACL) workflows.</p>
          </div>
          <DocumentVault />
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
