import React, { useState } from 'react';
import { DOCKER_DEPLOYMENT_BLUEPRINT, PYTHON_ARCHITECTURE_BLUEPRINT } from '../data';
import { Layout, Server, Database, Container, Layers, Code, Copy, Check } from 'lucide-react';

export default function ArchitectureTab() {
  const [copiedDocker, setCopiedDocker] = useState(false);
  const [copiedPython, setCopiedPython] = useState(false);

  const handleCopy = (text: string, setFn: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setFn(true);
    setTimeout(() => setFn(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Visual System architecture blueprint */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold uppercase font-mono text-slate-100 tracking-wider mb-4 flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-400" />
          Enterprise Modular Microservices Map
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2">
            <span className="p-1 px-1.5 rounded text-[9px] uppercase font-bold font-mono bg-indigo-950 text-indigo-300 border border-indigo-900">
              Web Client SPA
            </span>
            <div className="text-sm font-bold text-slate-100 font-mono">React / Tailwind</div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Dynamic multi-timeframe dashboard, live scanners, strategy simulator, Pine Script parameter injector, and AI manual deconstruction console.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2">
            <span className="p-1 px-1.5 rounded text-[9px] uppercase font-bold font-mono bg-emerald-950 text-emerald-300 border border-emerald-900">
              API Core Engine
            </span>
            <div className="text-sm font-bold text-slate-100 font-mono">FastAPI / Python</div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              High-throughput async server handling active signal configurations, economic protection thresholds, and proxying deconstruction pipelines to Gemini models.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2">
            <span className="p-1 px-1.5 rounded text-[9px] uppercase font-bold font-mono bg-blue-950 text-blue-300 border border-blue-900">
              Scheduled Scanner
            </span>
            <div className="text-sm font-bold text-slate-100 font-mono">Celery / Redis</div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Asynchronous distributed worker task loops parsing active TradingView symbol websocket feeds, mapping SMC support levels every 15 seconds.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2">
            <span className="p-1 px-1.5 rounded text-[9px] uppercase font-bold font-mono bg-purple-950 text-purple-300 border border-purple-900">
              Persistent DB
            </span>
            <div className="text-sm font-bold text-slate-100 font-mono">PostgreSQL Store</div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Primary relational query engine tracking compiled historical executions log metrics, active configurations, session limits, and user credentials.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Python folder structures code view */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-bold text-slate-250 font-mono uppercase tracking-wider">
                Microservice directory plan
              </span>
            </div>
            
            <button
              onClick={() => handleCopy(PYTHON_ARCHITECTURE_BLUEPRINT, setCopiedPython)}
              className="flex items-center gap-1.5 py-1 px-3 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-[10px] font-mono font-bold text-slate-300 rounded transition"
            >
              {copiedPython ? <Check className="h-3 w-3 text-emerald-400"/> : <Copy className="h-3 w-3"/>}
              {copiedPython ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-900 p-4 rounded-lg max-h-[350px] overflow-y-auto font-mono text-[11px] text-slate-300 custom-scrollbar">
            <pre className="whitespace-pre">{PYTHON_ARCHITECTURE_BLUEPRINT}</pre>
          </div>
        </div>

        {/* Docker Compose blue prints */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Container className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-250 font-mono uppercase tracking-wider">
                docker-compose.yml configuration
              </span>
            </div>
            
            <button
              onClick={() => handleCopy(DOCKER_DEPLOYMENT_BLUEPRINT, setCopiedDocker)}
              className="flex items-center gap-1.5 py-1 px-3 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-[10px] font-mono font-bold text-slate-300 rounded transition"
            >
              {copiedDocker ? <Check className="h-3 w-3 text-emerald-400"/> : <Copy className="h-3 w-3"/>}
              {copiedDocker ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-900 p-4 rounded-lg max-h-[350px] overflow-y-auto font-mono text-[11px] text-slate-300 custom-scrollbar">
            <pre className="whitespace-pre">{DOCKER_DEPLOYMENT_BLUEPRINT}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
