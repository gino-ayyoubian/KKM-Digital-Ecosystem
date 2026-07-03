import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Package, ServerCrash } from 'lucide-react';
import { Skeleton } from './ui/Skeleton';

// Simulated shipment nodes
const nodes = [
  { id: 'n1', name: 'Shanghai Port', x: 80, y: 40 },
  { id: 'n2', name: 'Rotterdam', x: 45, y: 30 },
  { id: 'n3', name: 'New York', x: 25, y: 35 },
  { id: 'n4', name: 'Dubai', x: 60, y: 45 },
  { id: 'n5', name: 'Singapore', x: 75, y: 60 },
];

export function SupplyChainMap() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeShipments, setActiveShipments] = useState<number>(142);
  const [anomalies, setAnomalies] = useState<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Randomly update numbers to simulate activity
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setActiveShipments(prev => prev + (Math.random() > 0.5 ? 1 : -1));
      if (Math.random() > 0.9) {
        setAnomalies(prev => prev + 1);
        setTimeout(() => setAnomalies(prev => Math.max(0, prev - 1)), 5000);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isLoading]);

  if (isLoading) {
    return (
      <Card className="w-full max-w-7xl mx-auto border-slate-200 dark:border-zinc-800 overflow-hidden">
        <CardHeader className="bg-slate-50 dark:bg-zinc-900/50 border-b border-slate-200 dark:border-zinc-800">
          <Skeleton className="h-10 w-1/3" />
        </CardHeader>
        <CardContent className="p-0">
          <Skeleton className="h-[400px] w-full rounded-none" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-7xl mx-auto border-slate-200 dark:border-zinc-800 overflow-hidden">
      <CardHeader className="bg-slate-50 dark:bg-zinc-900/50 border-b border-slate-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2 text-[#002855] dark:text-white">
              <Navigation className="w-5 h-5 text-kkm-orange" />
              Gilt Interactive Logistics Map
            </CardTitle>
            <CardDescription>Simulated global shipping routes and active node tracking.</CardDescription>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white dark:bg-zinc-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-zinc-700">
              <Package className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-semibold">{activeShipments} Active</span>
            </div>
            <AnimatePresence>
              {anomalies > 0 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2 bg-rose-100 dark:bg-rose-900/30 px-3 py-1.5 rounded-full border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-400"
                >
                  <ServerCrash className="w-4 h-4" />
                  <span className="text-sm font-semibold">{anomalies} Alert</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 relative bg-[#00152b] h-[400px] overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        </div>
        
        {/* Abstract SVG Map */}
        <svg className="w-full h-full absolute inset-0 z-10" preserveAspectRatio="none">
          {/* Static Routes */}
          <path d="M 80% 40% Q 60% 20% 45% 30% T 25% 35%" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M 45% 30% Q 55% 40% 60% 45% T 75% 60%" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M 80% 40% Q 85% 50% 75% 60%" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
          
          {/* Animated Shipments (Dots traveling along paths) */}
          <motion.circle r="3" fill="#00BFFF"
            animate={{
              cx: ["80%", "45%", "25%"],
              cy: ["40%", "30%", "35%"]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle r="3" fill="#FF7B00"
            animate={{
              cx: ["45%", "60%", "75%"],
              cy: ["30%", "45%", "60%"]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
          />
          <motion.circle r="3" fill="#10b981"
            animate={{
              cx: ["25%", "45%", "60%"],
              cy: ["35%", "30%", "45%"]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 1 }}
          />
        </svg>

        {/* Nodes */}
        {nodes.map(node => (
          <div 
            key={node.id} 
            className="absolute z-20 flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div className="w-4 h-4 bg-kkm-blue-dark border-2 border-kkm-blue-light rounded-full shadow-[0_0_15px_rgba(0,191,255,0.5)] group-hover:scale-125 transition-transform" />
            <div className="absolute top-6 whitespace-nowrap bg-slate-900/80 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity border border-slate-700">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-kkm-orange"/> {node.name}</span>
            </div>
          </div>
        ))}
        
        {/* Scan line effect */}
        <motion.div 
          className="absolute inset-0 z-30 pointer-events-none border-b-2 border-kkm-blue-light/30 shadow-[0_4px_20px_rgba(0,191,255,0.1)] bg-gradient-to-t from-kkm-blue-light/5 to-transparent"
          animate={{ y: ["-10%", "110%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{ height: "20%" }}
        />
      </CardContent>
    </Card>
  );
}
