import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { Skeleton } from './ui/Skeleton';

const controls = [
  { id: 'A.5', name: 'Information Security Policies', status: 'compliant', score: 100 },
  { id: 'A.6', name: 'Organization of Information Security', status: 'compliant', score: 100 },
  { id: 'A.9', name: 'Access Control (RBAC & SSO)', status: 'compliant', score: 98 },
  { id: 'A.12', name: 'Operations Security (Logging)', status: 'warning', score: 85 },
  { id: 'A.13', name: 'Communications Security (TLS)', status: 'compliant', score: 100 },
  { id: 'A.14', name: 'System Acquisition & Maintenance', status: 'non-compliant', score: 62 },
];

export function ComplianceAuditDashboard() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const overallScore = Math.round(controls.reduce((acc, curr) => acc + curr.score, 0) / controls.length);

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="lg:col-span-1 h-[250px]" />
          <Skeleton className="lg:col-span-2 h-[450px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Score Card */}
        <Card className="lg:col-span-1 bg-[#002855] text-white border-none shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Shield className="w-48 h-48" />
          </div>
          <CardContent className="p-8 flex flex-col justify-center h-full relative z-10">
            <p className="text-kkm-blue-light text-sm font-semibold uppercase tracking-wider mb-2">Overall ISO 27001 Score</p>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-6xl font-black">{overallScore}</span>
              <span className="text-2xl text-slate-400 mb-1">/ 100</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 mb-6">
              <motion.div 
                className="bg-emerald-400 h-2 rounded-full" 
                initial={{ width: 0 }}
                animate={{ width: `${overallScore}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Current compliance posture is <strong className="text-white">strong</strong>. Focus required on System Acquisition (A.14) to maintain certification readiness.
            </p>
          </CardContent>
        </Card>

        {/* Controls Checklist */}
        <Card className="lg:col-span-2 border-slate-200 dark:border-zinc-800">
          <CardHeader className="border-b border-slate-100 dark:border-zinc-800/50 pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              Real-Time Control Monitor
            </CardTitle>
            <CardDescription>Live tracking of critical ISMS controls.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-slate-100 dark:divide-zinc-800/50">
              {controls.map((control, index) => (
                <li key={control.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-zinc-900/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-zinc-800">
                      {control.status === 'compliant' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                      {control.status === 'warning' && <AlertTriangle className="w-5 h-5 text-kkm-orange" />}
                      {control.status === 'non-compliant' && <ShieldAlert className="w-5 h-5 text-rose-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span className="text-slate-500 dark:text-slate-400 mr-2">{control.id}</span>
                        {control.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {control.status === 'compliant' ? 'Automated verifications passed.' : 
                         control.status === 'warning' ? 'Manual audit required.' : 'Vulnerabilities detected. Action required.'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-medium px-2.5 py-1 rounded-full ${
                      control.status === 'compliant' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      control.status === 'warning' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                      'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                    }`}>
                      {control.score}%
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
