import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { Server, Database, Network, Lock, Code, FileJson, Layers, ArrowRightLeft } from 'lucide-react';

type Tab = 'architecture' | 'api' | 'components';

export function ApiArchitectureViewer() {
  const [activeTab, setActiveTab] = useState<Tab>('architecture');

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-zinc-900/50 p-1 rounded-lg mb-8 max-w-fit mx-auto border border-slate-200 dark:border-zinc-800">
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all ${
            activeTab === 'architecture'
              ? 'bg-white dark:bg-zinc-800 text-kkm-blue-dark dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Network className="w-4 h-4" />
            System Architecture
          </div>
        </button>
        <button
          onClick={() => setActiveTab('api')}
          className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all ${
            activeTab === 'api'
              ? 'bg-white dark:bg-zinc-800 text-kkm-blue-dark dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileJson className="w-4 h-4" />
            API Contracts
          </div>
        </button>
        <button
          onClick={() => setActiveTab('components')}
          className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all ${
            activeTab === 'components'
              ? 'bg-white dark:bg-zinc-800 text-kkm-blue-dark dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Component Specs
          </div>
        </button>
      </div>

      {/* Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'architecture' && <ArchitectureTab />}
        {activeTab === 'api' && <ApiContractsTab />}
        {activeTab === 'components' && <ComponentSpecsTab />}
      </div>
    </div>
  );
}

function ArchitectureTab() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-slate-200 dark:border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#002855] dark:text-white">
            <Server className="w-5 h-5 text-kkm-blue-light" />
            Event-Driven Microservices Topology
          </CardTitle>
          <CardDescription>High-level backend architecture supporting the KKM Digital Ecosystem.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative p-8 bg-slate-50 dark:bg-zinc-900/50 rounded-xl border border-slate-200 dark:border-zinc-800 overflow-hidden">
            {/* Visual Diagram Representation */}
            <div className="flex flex-col items-center gap-8">
              
              {/* Client Layer */}
              <div className="w-full max-w-3xl border-2 border-dashed border-slate-300 dark:border-zinc-700 rounded-lg p-4 text-center bg-white/50 dark:bg-zinc-950/50">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Client Layer (React / Vite)</span>
                <div className="flex justify-center gap-4 mt-3">
                  <div className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 rounded text-sm font-medium">KKM-IEH Portal</div>
                  <div className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 rounded text-sm font-medium">Mobile Apps</div>
                  <div className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 rounded text-sm font-medium">IoT Sensors</div>
                </div>
              </div>

              <ArrowRightLeft className="w-6 h-6 text-slate-400 rotate-90" />

              {/* API Gateway & Auth */}
              <div className="w-full max-w-3xl flex gap-4">
                <div className="flex-1 bg-kkm-blue-dark text-white rounded-lg p-4 text-center shadow-lg">
                  <Lock className="w-5 h-5 mx-auto mb-2 opacity-80" />
                  <span className="text-sm font-bold">API Gateway (Kong)</span>
                  <p className="text-xs opacity-70 mt-1">Rate Limiting, Routing, WAF</p>
                </div>
                <div className="flex-1 bg-slate-800 text-white rounded-lg p-4 text-center shadow-lg">
                  <ShieldCheck className="w-5 h-5 mx-auto mb-2 opacity-80" />
                  <span className="text-sm font-bold">Identity (Keycloak)</span>
                  <p className="text-xs opacity-70 mt-1">OAuth2, OIDC, RBAC</p>
                </div>
              </div>

              <ArrowRightLeft className="w-6 h-6 text-slate-400 rotate-90" />

              {/* Microservices */}
              <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg p-4 text-center shadow-sm">
                  <span className="text-sm font-bold text-kkm-blue-dark dark:text-kkm-blue-light">Core API</span>
                  <p className="text-xs text-slate-500 mt-1">Node.js / NestJS</p>
                  <p className="text-[10px] text-slate-400 mt-2">Portal, Users, Deal Rooms</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg p-4 text-center shadow-sm">
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Gmel AI Engine</span>
                  <p className="text-xs text-slate-500 mt-1">Python / FastAPI</p>
                  <p className="text-[10px] text-slate-400 mt-2">Predictive Maintenance, LLMs</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg p-4 text-center shadow-sm">
                  <span className="text-sm font-bold text-kkm-orange">Gilt Logistics</span>
                  <p className="text-xs text-slate-500 mt-1">Go (Golang)</p>
                  <p className="text-[10px] text-slate-400 mt-2">High-throughput tracking</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg p-4 text-center shadow-sm">
                  <span className="text-sm font-bold text-purple-600 dark:text-purple-400">Gnova Twin</span>
                  <p className="text-xs text-slate-500 mt-1">C++ / Node.js</p>
                  <p className="text-[10px] text-slate-400 mt-2">BIM Streaming, WebSockets</p>
                </div>
              </div>

              <ArrowRightLeft className="w-6 h-6 text-slate-400 rotate-90" />

              {/* Data Layer */}
              <div className="w-full max-w-3xl bg-slate-900 text-white rounded-lg p-6 border border-slate-700 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/data/800/200?blur=4')] opacity-10 mix-blend-overlay" />
                <div className="relative z-10 flex flex-col items-center">
                  <Database className="w-6 h-6 mb-2 text-emerald-400" />
                  <span className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-4">Central Data Foundation</span>
                  <div className="flex w-full gap-4">
                    <div className="flex-1 bg-slate-800/80 rounded p-3 text-center border border-slate-700">
                      <span className="text-xs font-semibold">Event Ledger</span>
                      <p className="text-[10px] text-slate-400 mt-1">Apache Kafka</p>
                    </div>
                    <div className="flex-1 bg-slate-800/80 rounded p-3 text-center border border-slate-700">
                      <span className="text-xs font-semibold">Relational Data</span>
                      <p className="text-[10px] text-slate-400 mt-1">PostgreSQL</p>
                    </div>
                    <div className="flex-1 bg-slate-800/80 rounded p-3 text-center border border-slate-700">
                      <span className="text-xs font-semibold">Time-Series</span>
                      <p className="text-[10px] text-slate-400 mt-1">InfluxDB (Telemetry)</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ApiContractsTab() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-slate-200 dark:border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#002855] dark:text-white">
            <Code className="w-5 h-5 text-kkm-blue-light" />
            RESTful API Specifications (v1)
          </CardTitle>
          <CardDescription>Standardized OpenAPI 3.0 contracts for frontend-backend communication.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          
          {/* Endpoint 1 */}
          <div className="border border-slate-200 dark:border-zinc-800 rounded-lg overflow-hidden">
            <div className="bg-slate-50 dark:bg-zinc-900/50 px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-3">
              <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-1 rounded text-xs font-bold font-mono">POST</span>
              <span className="font-mono text-sm text-slate-700 dark:text-slate-300">/api/v1/accelerator/applications</span>
            </div>
            <div className="p-4 bg-white dark:bg-zinc-950">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Submits a new startup application to the KKM Investment Committee.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">Request Payload (JSON)</span>
                  <pre className="text-[11px] font-mono bg-slate-900 text-slate-50 p-3 rounded-md overflow-x-auto">
{`{
  "startupName": "string (required)",
  "domain": "enum: renewables|medical|fintech|deeptech",
  "pitchDeckUrl": "string (uri)",
  "financialMetrics": "object"
}`}
                  </pre>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">Response (201 Created)</span>
                  <pre className="text-[11px] font-mono bg-slate-900 text-slate-50 p-3 rounded-md overflow-x-auto">
{`{
  "status": "success",
  "data": {
    "applicationId": "uuid",
    "dealRoomUrl": "string (uri)",
    "status": "PENDING_COMMITTEE_REVIEW"
  }
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Endpoint 2 */}
          <div className="border border-slate-200 dark:border-zinc-800 rounded-lg overflow-hidden">
            <div className="bg-slate-50 dark:bg-zinc-900/50 px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-3">
              <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded text-xs font-bold font-mono">GET</span>
              <span className="font-mono text-sm text-slate-700 dark:text-slate-300">/api/v1/telemetry/stream</span>
              <span className="ml-auto bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">WebSocket / SSE</span>
            </div>
            <div className="p-4 bg-white dark:bg-zinc-950">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Establishes a persistent connection to stream real-time telemetry from Gmel, Gilt, and Gnova.</p>
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">Event Stream Payload</span>
                <pre className="text-[11px] font-mono bg-slate-900 text-slate-50 p-3 rounded-md overflow-x-auto">
{`{
  "event_id": "uuid",
  "timestamp": "ISO-8601",
  "source": "gmel|gilt|gnova",
  "metrics": {
    "health_score": "float",
    "active_nodes": "integer",
    "throughput_mbps": "float"
  }
}`}
                </pre>
              </div>
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

function ComponentSpecsTab() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-slate-200 dark:border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#002855] dark:text-white">
            <Layers className="w-5 h-5 text-kkm-blue-light" />
            Frontend Component Specifications
          </CardTitle>
          <CardDescription>Strict guidelines for React component development within the KKM Ecosystem.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-zinc-900/50 rounded-lg border border-slate-200 dark:border-zinc-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">1. Strict Typing (TypeScript)</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  All components must define explicit interfaces for Props. <code>any</code> types are strictly prohibited. Enums or Union types must be used for finite states (e.g., <code>variant: 'primary' | 'secondary'</code>).
                </p>
              </div>
              
              <div className="p-4 bg-slate-50 dark:bg-zinc-900/50 rounded-lg border border-slate-200 dark:border-zinc-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">2. Internationalization (i18n) Native</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Hardcoded strings are forbidden. All text must be routed through the <code>useLanguage()</code> hook. Components must support dynamic <code>dir="rtl"</code> injection via CSS logical properties (e.g., <code>ms-4</code> instead of <code>ml-4</code>).
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-zinc-900/50 rounded-lg border border-slate-200 dark:border-zinc-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">3. Accessibility (WCAG 2.1 AA)</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Interactive elements must be keyboard navigable. ARIA labels are required for icon-only buttons. Color contrast ratios must exceed 4.5:1 for standard text.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-zinc-900/50 rounded-lg border border-slate-200 dark:border-zinc-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">4. Tailwind CSS Conventions</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Use the <code>cn()</code> utility (clsx + tailwind-merge) for conditional class joining. Adhere strictly to the KKM color palette defined in <code>tailwind.config.js</code>. Avoid arbitrary values (<code>w-[321px]</code>) in favor of standard spacing scales.
                </p>
              </div>
            </div>

          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Dummy ShieldCheck for the diagram
function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2-1 4-2 7-2 2.5 0 4.5 1 6 2a1 1 0 0 1 1 1v7z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
