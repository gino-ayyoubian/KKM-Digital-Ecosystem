import React from 'react';
import { Card, CardContent } from './ui/Card';
import { Cpu, Network, Box, Globe2, Building2, ArrowRight } from 'lucide-react';

export function DigitalizationFramework() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
        
        {/* Core EPCM - Large spanning card */}
        <Card className="md:col-span-2 md:row-span-2 overflow-hidden relative group border-kkm-blue-dark/20 dark:border-kkm-blue-dark/40">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-zinc-900 dark:to-zinc-950 z-0" />
          <div className="absolute right-0 top-0 w-64 h-64 bg-kkm-blue-dark/5 dark:bg-kkm-blue-dark/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110 duration-700" />
          <CardContent className="relative z-10 h-full flex flex-col justify-between p-8">
            <div>
              <div className="w-12 h-12 rounded-lg bg-kkm-blue-dark text-white flex items-center justify-center mb-6 shadow-lg shadow-kkm-blue-dark/20">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Core EPCM Services</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
                Engineering, Procurement, Construction, and Management. The traditional foundation of KKM International, now fully augmented by our proprietary digital ecosystem to deliver unprecedented efficiency and precision.
              </p>
            </div>
            <div className="flex items-center text-sm font-semibold text-kkm-blue-dark dark:text-kkm-blue-light mt-6">
              <span>View EPCM Capabilities</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>

        {/* Gmel */}
        <Card className="overflow-hidden relative group border-slate-200 dark:border-zinc-800 hover:border-kkm-blue-light/50 dark:hover:border-kkm-blue-light/50 transition-colors">
          <CardContent className="h-full flex flex-col p-6">
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-kkm-blue-light flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Gmel</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 flex-1">
              Generative Machine Engineering Logic. AI-driven predictive maintenance and structural analysis engine.
            </p>
          </CardContent>
        </Card>

        {/* Gilt */}
        <Card className="overflow-hidden relative group border-slate-200 dark:border-zinc-800 hover:border-kkm-orange/50 dark:hover:border-kkm-orange/50 transition-colors">
          <CardContent className="h-full flex flex-col p-6">
            <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-kkm-orange flex items-center justify-center mb-4">
              <Box className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Gilt</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 flex-1">
              Global Intelligent Logistics Tracking. Real-time supply chain visibility and automated material routing.
            </p>
          </CardContent>
        </Card>

        {/* Gnova */}
        <Card className="overflow-hidden relative group border-slate-200 dark:border-zinc-800 hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-colors">
          <CardContent className="h-full flex flex-col p-6">
            <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <Network className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Gnova</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 flex-1">
              Global Network of Virtual Assets. Digital Twin simulations and BIM integration platform.
            </p>
          </CardContent>
        </Card>

        {/* KKM-IEH */}
        <Card className="overflow-hidden relative group border-slate-200 dark:border-zinc-800 hover:border-kkm-blue-dark/50 dark:hover:border-kkm-blue-dark/50 transition-colors">
          <CardContent className="h-full flex flex-col p-6">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-zinc-800 text-kkm-blue-dark dark:text-white flex items-center justify-center mb-4">
              <Globe2 className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">KKM-IEH</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 flex-1">
              International Engineering Hub. The central collaborative portal connecting all global stakeholders.
            </p>
          </CardContent>
        </Card>

        {/* Integration Note - Spans 2 cols on large screens */}
        <Card className="md:col-span-3 lg:col-span-4 bg-slate-900 dark:bg-zinc-900 border-none text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/network/1920/400?blur=4')] opacity-20 mix-blend-overlay" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-r from-kkm-blue-dark/90 to-transparent" />
          <CardContent className="relative z-10 h-full flex flex-col justify-center p-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-kkm-orange animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-kkm-orange">Ecosystem Synergy</span>
            </div>
            <h3 className="text-xl md:text-2xl font-semibold max-w-2xl leading-snug">
              All 4 technology products feed telemetry data into the central Event Ledger, creating a unified Organizational Digital Twin for KKM International.
            </h3>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
