import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Activity, Cpu, Box, Network, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Skeleton } from './ui/Skeleton';

// Mock data generator for the real-time chart
const generateInitialData = () => {
  const data = [];
  const now = new Date();
  for (let i = 20; i >= 0; i--) {
    data.push({
      time: new Date(now.getTime() - i * 2000).toLocaleTimeString([], { hour12: false, second: '2-digit', minute: '2-digit' }),
      gmel: Math.floor(Math.random() * 50) + 100,
      gilt: Math.floor(Math.random() * 30) + 50,
      gnova: Math.floor(Math.random() * 20) + 20,
    });
  }
  return data;
};

export function DigitalTwinDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(generateInitialData());
  const [metrics, setMetrics] = useState({
    gmelHealth: 98.4,
    giltActive: 124,
    gnovaSims: 12,
    totalEvents: 845920,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setData((currentData) => {
        const newData = [...currentData.slice(1)];
        const now = new Date();
        newData.push({
          time: now.toLocaleTimeString([], { hour12: false, second: '2-digit', minute: '2-digit' }),
          gmel: Math.floor(Math.random() * 50) + 100,
          gilt: Math.floor(Math.random() * 30) + 50,
          gnova: Math.floor(Math.random() * 20) + 20,
        });
        return newData;
      });

      setMetrics((prev) => ({
        gmelHealth: Math.max(95, Math.min(100, prev.gmelHealth + (Math.random() - 0.5) * 0.5)),
        giltActive: prev.giltActive + (Math.random() > 0.8 ? 1 : 0) - (Math.random() > 0.9 ? 1 : 0),
        gnovaSims: prev.gnovaSims,
        totalEvents: prev.totalEvents + Math.floor(Math.random() * 100) + 170,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-[120px]" />
          <Skeleton className="h-[120px]" />
          <Skeleton className="h-[120px]" />
          <Skeleton className="h-[120px]" />
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-900 border-slate-800 text-white">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Total Telemetry Events</p>
              <h3 className="text-3xl font-bold font-mono tracking-tight text-kkm-blue-light">
                {metrics.totalEvents.toLocaleString()}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-kkm-blue-dark/50 flex items-center justify-center">
              <Activity className="w-6 h-6 text-kkm-blue-light" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Gmel: Structural Health</p>
              <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {metrics.gmelHealth.toFixed(1)}%
              </h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-kkm-orange">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Gilt: Active Shipments</p>
              <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {metrics.giltActive}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
              <Box className="w-5 h-5 text-kkm-orange" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Gnova: Active BIM Sims</p>
              <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {metrics.gnovaSims}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
              <Network className="w-5 h-5 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Chart Area */}
      <Card className="border-slate-200 dark:border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Zap className="w-5 h-5 text-kkm-orange" />
              Real-Time Event Ledger Ingestion
            </CardTitle>
            <p className="text-sm text-slate-500 mt-1">Events per second from Gmel, Gilt, and Gnova sensors</p>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-slate-600 dark:text-slate-400">Gmel</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-kkm-orange" />
              <span className="text-slate-600 dark:text-slate-400">Gilt</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-slate-600 dark:text-slate-400">Gnova</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorGmel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorGilt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f79400" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f79400" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorGnova" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="gmel" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorGmel)" isAnimationActive={false} />
                <Area type="monotone" dataKey="gilt" stroke="#f79400" strokeWidth={2} fillOpacity={1} fill="url(#colorGilt)" isAnimationActive={false} />
                <Area type="monotone" dataKey="gnova" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorGnova)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
