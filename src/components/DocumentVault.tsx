import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { FileText, ShieldCheck, ShieldAlert, Download, MoreVertical, FileArchive, Search, UploadCloud } from 'lucide-react';
import { Button } from './ui/Button';
import { Skeleton } from './ui/Skeleton';

const documents = [
  { id: 'DOC-901', name: 'Master_Service_Agreement_v2.pdf', date: '2026-07-01', size: '2.4 MB', acl: 'Level 3: Confidential', scan: 'clean' },
  { id: 'DOC-902', name: 'Gnova_Architecture_Blueprint.dwg', date: '2026-07-02', size: '14.1 MB', acl: 'Level 2: Internal', scan: 'clean' },
  { id: 'DOC-903', name: 'Q3_Financial_Projections.xlsx', date: '2026-07-03', size: '840 KB', acl: 'Level 4: Restricted', scan: 'scanning' },
  { id: 'DOC-904', name: 'Public_Press_Release_Final.pdf', date: '2026-07-03', size: '1.1 MB', acl: 'Level 1: Public', scan: 'clean' },
];

export function DocumentVault() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="w-full max-w-7xl mx-auto border-slate-200 dark:border-zinc-800">
      <CardHeader className="border-b border-slate-100 dark:border-zinc-800/50 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <CardTitle className="text-lg flex items-center gap-2 text-[#002855] dark:text-white">
            <FileArchive className="w-5 h-5 text-kkm-blue-light" />
            Secure Document Vault
          </CardTitle>
          <CardDescription>ISO 27001 compliant file management with automated malware scanning.</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search vault..." 
              className="pl-9 pr-4 py-1.5 text-sm bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-1 focus:ring-kkm-blue-light"
            />
          </div>
          <Button variant="primary" size="sm" className="flex items-center gap-2">
            <UploadCloud className="w-4 h-4" />
            Upload File
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-zinc-900/50 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-3">Document Name</th>
                <th className="px-6 py-3">Upload Date</th>
                <th className="px-6 py-3">Size</th>
                <th className="px-6 py-3">Access Control (ACL)</th>
                <th className="px-6 py-3">Security Scan</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/50">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><Skeleton className="h-5 w-48" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-5 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-5 w-16" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-32 rounded-full" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-5 w-20" /></td>
                    <td className="px-6 py-4 text-right"><Skeleton className="h-5 w-12 ml-auto" /></td>
                  </tr>
                ))
              ) : (
                documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-zinc-900/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-slate-400 group-hover:text-kkm-blue-light transition-colors" />
                      <span className="font-medium text-slate-900 dark:text-slate-100">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{doc.date}</td>
                  <td className="px-6 py-4 text-slate-500">{doc.size}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
                      doc.acl.includes('Confidential') ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800/50' :
                      doc.acl.includes('Restricted') ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/50' :
                      doc.acl.includes('Internal') ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/50' :
                      'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                    }`}>
                      {doc.acl}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {doc.scan === 'clean' ? (
                      <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                        <ShieldCheck className="w-4 h-4" /> Passed
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-medium">
                        <ShieldAlert className="w-4 h-4 animate-pulse" /> Scanning...
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-slate-400 hover:text-kkm-blue-light transition-colors" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" title="Options">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
