import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/Card';
import { Layers, Box, Maximize, Settings2, ShieldCheck, Zap } from 'lucide-react';
import { Skeleton } from './ui/Skeleton';

export function BimViewer() {
  const [activeLayer, setActiveLayer] = useState<'all' | 'structural' | 'electrical'>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <Card className="w-full max-w-7xl mx-auto border-slate-200 dark:border-zinc-800 overflow-hidden bg-slate-900">
        <CardContent className="p-0 relative h-[500px] flex">
          <div className="w-64 bg-slate-950 p-4 border-r border-slate-800">
            <Skeleton className="h-6 w-32 mb-6" />
            <Skeleton className="h-10 w-full mb-2" />
            <Skeleton className="h-10 w-full mb-2" />
            <Skeleton className="h-10 w-full mb-2" />
          </div>
          <div className="flex-1 bg-slate-900 flex items-center justify-center p-8">
            <Skeleton className="w-full h-full rounded-xl opacity-20" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-7xl mx-auto border-slate-200 dark:border-zinc-800 overflow-hidden bg-slate-900">
      <CardContent className="p-0 relative h-[500px] flex">
        
        {/* Left Sidebar - Controls */}
        <div className="w-64 bg-slate-950/80 backdrop-blur-md border-r border-slate-800 p-4 flex flex-col z-20">
          <div className="flex items-center gap-2 text-white mb-6">
            <Box className="w-5 h-5 text-kkm-blue-light" />
            <h3 className="font-semibold tracking-tight">Gnova Viewer</h3>
          </div>
          
          <div className="space-y-4 flex-1">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Layers</p>
              <div className="space-y-1">
                <button 
                  onClick={() => setActiveLayer('all')}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${activeLayer === 'all' ? 'bg-kkm-blue-light/20 text-kkm-blue-light' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <Layers className="w-4 h-4 inline-block mr-2" /> Master Model
                </button>
                <button 
                  onClick={() => setActiveLayer('structural')}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${activeLayer === 'structural' ? 'bg-kkm-blue-light/20 text-kkm-blue-light' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <Box className="w-4 h-4 inline-block mr-2" /> Structural
                </button>
                <button 
                  onClick={() => setActiveLayer('electrical')}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${activeLayer === 'electrical' ? 'bg-kkm-blue-light/20 text-kkm-blue-light' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <Zap className="w-4 h-4 inline-block mr-2" /> MEP / Electrical
                </button>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-800">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Clash Detection</p>
              <div className="bg-emerald-900/30 border border-emerald-800/50 rounded p-3 flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-emerald-400">0 Clashes Detected</p>
                  <p className="text-[10px] text-slate-400 mt-1">Live simulation synced with Event Ledger.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Central Canvas Area */}
        <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-[#0a1128]">
          {/* Blueprint Grid */}
          <div className="absolute inset-0 opacity-30" 
               style={{ backgroundImage: 'linear-gradient(rgba(0,191,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
          </div>

          {/* Simulated 3D Graphic (Isometric CSS representation) */}
          <div className="relative w-64 h-64 transform -rotate-45 rotate-x-60 scale-150 transition-all duration-700 ease-in-out hover:scale-125">
            {/* Base Grid */}
            <div className="absolute inset-0 border-2 border-kkm-blue-dark/50 bg-kkm-blue-dark/20 shadow-2xl" />
            
            {/* Structural Layer */}
            <div className={`absolute inset-4 border-2 border-slate-400/50 bg-slate-300/10 transition-all duration-500 ${activeLayer === 'electrical' ? 'opacity-10 translate-z-0' : 'opacity-100 translate-z-10'}`} style={{ transform: 'translateZ(40px)' }}>
              {/* Pillars */}
              <div className="absolute top-0 left-0 w-2 h-2 bg-slate-200 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-slate-200" />
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-slate-200" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-slate-200" />
            </div>

            {/* Electrical Layer */}
            <div className={`absolute inset-8 border border-yellow-500/50 bg-yellow-500/5 transition-all duration-500 ${activeLayer === 'structural' ? 'opacity-10 translate-z-0' : 'opacity-100 translate-z-20'}`} style={{ transform: 'translateZ(80px)' }}>
              {/* Simulated conduits */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
              <div className="absolute top-0 left-1/2 w-px h-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
            </div>
          </div>

          {/* Floating Controls */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded backdrop-blur border border-slate-700 transition-colors">
              <Settings2 className="w-5 h-5" />
            </button>
            <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded backdrop-blur border border-slate-700 transition-colors">
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
