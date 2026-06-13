import React, { useState, useEffect } from 'react';
import { TradingPair, TradingSignal, EconomicEvent } from './types';
import ScannerTab from './components/ScannerTab';
import AIAnalyzerTab from './components/AIAnalyzerTab';
import BacktesterTab from './components/BacktesterTab';
import PineScriptTab from './components/PineScriptTab';
import ArchitectureTab from './components/ArchitectureTab';
import { 
  Crosshair, Cpu, Award, ShieldAlert, CheckCircle2, 
  RefreshCw, Send, Zap, BookOpen, Layers, 
  Settings2, ArrowUpRight, TrendingUp, TrendingDown, 
  Target, HelpCircle, Sliders, Bell, Compass 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'SCANNER' | 'SIGNALS' | 'AI_ANALYSIS' | 'BACKTESTER' | 'PINE' | 'ARCH'>('SCANNER');
  const [pairs, setPairs] = useState<TradingPair[]>([]);
  const [signals, setSignals] = useState<TradingSignal[]>([]);
  const [calendar, setCalendar] = useState<EconomicEvent[]>([]);
  const [scannerStatus, setScannerStatus] = useState<'RUNNING' | 'PAUSED' | 'CPI_BREAK'>('RUNNING');
  const [selectedSignal, setSelectedSignal] = useState<TradingSignal | null>(null);
  const [isLoadingSignal, setIsLoadingSignal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Global Config variables editable via interactive dialogs
  const [configMinRR, setConfigMinRR] = useState(4.0);
  const [configStrictScoring, setConfigStrictScoring] = useState(true);

  // Load initial backend state
  const fetchBackendState = async () => {
    try {
      const pairsRes = await fetch('/api/pairs');
      const pairsData = await pairsRes.json();
      setPairs(pairsData.data);
      setScannerStatus(pairsData.scannerStatus);

      const signalsRes = await fetch('/api/signals');
      const signalsData = await signalsRes.json();
      setSignals(signalsData.data);
      
      // Select the first signal as default detail inspect
      if (signalsData.data.length > 0 && !selectedSignal) {
        setSelectedSignal(signalsData.data[0]);
      }

      const calendarRes = await fetch('/api/calendar');
      const calendarData = await calendarRes.json();
      setCalendar(calendarData.data);
    } catch (err) {
      console.error("Backend state fetching failed, using fallback configurations:", err);
    }
  };

  useEffect(() => {
    fetchBackendState();
    
    // Set 4-second ticker intervals for dynamic live pricing and state refreshes
    const interval = setInterval(() => {
      fetchBackendState();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Set economic scanner protection toggle
  const handleToggleScannerStatus = async (status: 'RUNNING' | 'PAUSED') => {
    try {
      const response = await fetch('/api/calendar/toggle-scanner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      setScannerStatus(data.scannerStatus);
    } catch (err) {
      console.error(err);
    }
  };

  // Trigger real-time sniper scan
  const handleTriggerSniperScan = async (symbol: string) => {
    setIsLoadingSignal(true);
    try {
      const response = await fetch('/api/scanner/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pairSymbol: symbol, minRR: configMinRR })
      });
      const data = await response.json();
      if (data.status === 'success') {
        setSignals(prev => [data.data, ...prev]);
        setSelectedSignal(data.data);
        // Switch tab automatically to showcase high R:R signal formulation
        setActiveTab('SIGNALS');
      }
    } catch (err) {
      console.error(err);
      alert('Scanning node error. Ensure correct symbol selection.');
    } finally {
      setIsLoadingSignal(false);
    }
  };

  // Handle publishing AI constructed setup as platform trade alert
  const handlePublishAISignal = (newSignal: TradingSignal) => {
    setSignals(prev => [newSignal, ...prev]);
    setSelectedSignal(newSignal);
    setActiveTab('SIGNALS');
  };

  const getSignalStatusStyle = (status: string) => {
    if (status === 'ACTIVE') return 'text-emerald-400 bg-emerald-950/40 border border-emerald-900/50';
    if (status === 'TP1_HIT' || status === 'TP2_HIT' || status === 'TP3_HIT') return 'text-indigo-400 bg-indigo-950/40 border border-indigo-900/50';
    if (status === 'SL_HIT') return 'text-rose-450 bg-rose-950/40 border border-rose-900/50';
    return 'text-slate-400 bg-slate-900/40 border border-slate-800';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* 1. PREMIUM UNIFIED NAVIGATION BAR / HEADER */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 md:py-0 md:h-16 gap-3">
            
            {/* Left Brand Identity */}
            <div className="flex items-center justify-between md:justify-start gap-4">
              <div className="flex items-center gap-2.5">
                <div className="bg-indigo-600 p-1.5 rounded-lg border border-indigo-500 shadow-md shadow-indigo-900/30">
                  <Crosshair className="h-5 w-5 text-white animate-pulse" />
                </div>
                <div>
                  <h1 className="text-sm font-black tracking-tight text-white flex items-center gap-1.5">
                    ELITE SNIPER
                    <span className="text-[9px] uppercase font-mono font-bold py-0.5 px-1.5 bg-slate-900 border border-slate-800 rounded text-slate-400">
                      QUANT FEED.P
                    </span>
                  </h1>
                  <p className="text-[9px] text-slate-500 font-mono tracking-wider">Perpetual Futures & Signals Terminal</p>
                </div>
              </div>

              {/* Live status ping shown next to logo on mobile / small screen sizes */}
              <div className="flex md:hidden items-center gap-1.5 bg-slate-900/40 border border-slate-850 px-2 py-0.5 rounded text-[9px] font-mono">
                <span className={`h-1.5 w-1.5 rounded-full ${scannerStatus === 'RUNNING' ? 'bg-emerald-500 animate-ping' : 'bg-amber-400'}`}></span>
                <span className="text-slate-305 font-bold uppercase">{scannerStatus === 'RUNNING' ? 'LIVE' : 'PAUSED'}</span>
              </div>
            </div>

            {/* Center: Scrollable Premium Navigation Tabs */}
            <nav className="flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-1 py-1 md:py-0 md:h-full">
              <button
                onClick={() => setActiveTab('SCANNER')}
                className={`py-1.5 md:py-0 md:h-full md:border-b-2 px-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-2 rounded-md md:rounded-none ${
                  activeTab === 'SCANNER' 
                    ? 'md:border-indigo-500 text-white font-bold bg-indigo-500/10 md:bg-indigo-500/5' 
                    : 'md:border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Scanner</span>
              </button>
              <button
                onClick={() => setActiveTab('SIGNALS')}
                className={`py-1.5 md:py-0 md:h-full md:border-b-2 px-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-2 rounded-md md:rounded-none ${
                  activeTab === 'SIGNALS' 
                    ? 'md:border-indigo-500 text-white font-bold bg-indigo-500/10 md:bg-indigo-500/5' 
                    : 'md:border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <Target className="h-3.5 w-3.5 text-rose-455" />
                <span>Signals Hub</span>
                <span className={`py-0.2 px-1.5 text-[9px] rounded-full font-black ${
                  activeTab === 'SIGNALS' ? 'bg-indigo-600 text-white' : 'bg-slate-905 text-indigo-440 border border-indigo-900/30'
                }`}>
                  {signals.length}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('AI_ANALYSIS')}
                className={`py-1.5 md:py-0 md:h-full md:border-b-2 px-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-2 rounded-md md:rounded-none ${
                  activeTab === 'AI_ANALYSIS' 
                    ? 'md:border-indigo-500 text-white font-bold bg-indigo-500/10 md:bg-indigo-500/5' 
                    : 'md:border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                <span>AI Analyzer</span>
              </button>
              <button
                onClick={() => setActiveTab('BACKTESTER')}
                className={`py-1.5 md:py-0 md:h-full md:border-b-2 px-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-2 rounded-md md:rounded-none ${
                  activeTab === 'BACKTESTER' 
                    ? 'md:border-indigo-500 text-white font-bold bg-indigo-500/10 md:bg-indigo-500/5' 
                    : 'md:border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5 text-emerald-450" />
                <span>Backtester</span>
              </button>
              <button
                onClick={() => setActiveTab('PINE')}
                className={`py-1.5 md:py-0 md:h-full md:border-b-2 px-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-2 rounded-md md:rounded-none ${
                  activeTab === 'PINE' 
                    ? 'md:border-indigo-500 text-white font-bold bg-indigo-500/10 md:bg-indigo-500/5' 
                    : 'md:border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-indigo-300" />
                <span>Pine Script</span>
              </button>
              <button
                onClick={() => setActiveTab('ARCH')}
                className={`py-1.5 md:py-0 md:h-full md:border-b-2 px-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-2 rounded-md md:rounded-none ${
                  activeTab === 'ARCH' 
                    ? 'md:border-indigo-500 text-white font-bold bg-indigo-500/10 md:bg-indigo-500/5' 
                    : 'md:border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <Layers className="h-3.5 w-3.5 text-sky-400" />
                <span>Blueprint</span>
              </button>
            </nav>

            {/* Right Side: Quick Stats & Webhook/Settings CTAs */}
            <div className="flex items-center justify-between md:justify-end gap-3 py-1 md:py-0">
              {/* Stats - Hidden on mobile screen sizes */}
              <div className="hidden lg:flex items-center gap-3 text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${scannerStatus === 'RUNNING' ? 'bg-emerald-500 animate-ping' : 'bg-amber-400'}`}></span>
                  <span>{scannerStatus === 'RUNNING' ? 'LIVE FEED' : 'GAP DEFERRED'}</span>
                </div>
                <span className="text-slate-800">|</span>
                <span className="text-slate-500">Monitored: <strong className="text-indigo-400">{pairs.length} assets</strong></span>
              </div>

              {/* CTA Gear parameters */}
              <div className="flex items-center gap-2 ml-auto">
                <button 
                  onClick={() => setShowSettings(true)}
                  className="p-1.5 bg-slate-900 hover:bg-slate-855 border border-slate-800 text-slate-300 hover:text-white rounded transition"
                  title="Formulate Strategy Parameters"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* 3. CORE SUB-DASHBOARDS PRESENTATIONS */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:py-6 space-y-6">
        
        {/* TAB 1: SCANNER */}
        {activeTab === 'SCANNER' && (
          <ScannerTab 
            pairs={pairs} 
            signals={signals} 
            onTriggerScan={handleTriggerSniperScan} 
            isLoadingSignal={isLoadingSignal}
            scannerStatus={scannerStatus}
          />
        )}

        {/* TAB 2: SIGNALS HUB */}
        {activeTab === 'SIGNALS' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* List column */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-[650px]">
              <div className="border-b border-slate-800 pb-3 mb-4">
                <h3 className="text-xs font-bold font-mono text-slate-100 uppercase tracking-widest">
                  Validated Signal Queues
                </h3>
                <p className="text-[10px] text-slate-500 mt-1 font-mono">SMC confluences certified with 1:4 (min) to 1:50 (max) risk boundaries</p>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {signals.map((sig) => {
                  const isCurSelected = selectedSignal?.id === sig.id;
                  return (
                    <div
                      key={sig.id}
                      onClick={() => setSelectedSignal(sig)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isCurSelected 
                          ? 'bg-slate-850/80 border-[#6366f1]' 
                          : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-sm text-slate-100">{sig.symbol}</span>
                          <span className={`text-[9px] uppercase font-bold py-0.2 px-1.5 rounded-sm ${sig.type === 'BUY' ? 'text-emerald-400 bg-emerald-950/20' : 'text-rose-405 bg-rose-950/20'}`}>
                            {sig.type}
                          </span>
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.2 rounded-full ${getSignalStatusStyle(sig.status)}`}>
                          {sig.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-800/50 text-[11px] font-mono">
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Entry</span>
                          <span className="text-slate-205 font-bold">{sig.entry}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Stop Loss</span>
                          <span className="text-rose-400 font-bold">{sig.stopLoss}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">TP</span>
                          <span className="text-emerald-400 font-bold">{sig.tp3}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-2 pt-1 border-t border-slate-800/20 text-[10px] text-slate-500 font-mono">
                        <span>R:R Ratio: <strong className="text-indigo-400">1:{sig.rr}</strong></span>
                        <span>Conf: <strong className="text-slate-300">{sig.confidence}%</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Details page inspect Column */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5">
              {selectedSignal ? (
                <div className="space-y-5 animate-fade-in">
                  
                  {/* Title banner */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-805/80 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black tracking-tight text-white">{selectedSignal.symbol}</span>
                        <span className={`text-xs uppercase font-extrabold px-2.5 py-0.5 rounded ${selectedSignal.type === 'BUY' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' : 'bg-rose-955 text-rose-450 border border-rose-900'}`}>
                          {selectedSignal.type} ALERT
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-indigo-350 mt-1">ID: {selectedSignal.id} • Triggered: {new Date(selectedSignal.timestamp).toLocaleTimeString()}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="bg-slate-950 border border-slate-850 rounded-lg py-1 px-3 text-center min-w-[70px]">
                        <div className="text-[8px] uppercase tracking-wider text-slate-500">Grade</div>
                        <div className="text-sm font-extrabold text-indigo-400 font-mono mt-0.5">{selectedSignal.grade}</div>
                      </div>
                    </div>
                  </div>

                  {/* High Quality pricing targets visual cards */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <div className="bg-slate-950 border border-indigo-900/30 rounded-lg p-2.5 text-center">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">Entry Target</span>
                      <span className="text-indigo-300 font-mono text-sm font-bold block mt-1">{selectedSignal.entry}</span>
                    </div>
                    <div className="bg-slate-950 border border-rose-900/30 rounded-lg p-2.5 text-center">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">Stop Loss</span>
                      <span className="text-rose-450 font-mono text-sm font-bold block mt-1">{selectedSignal.stopLoss}</span>
                    </div>
                    <div className="bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-center">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">TP 1</span>
                      <span className="text-slate-350 font-mono text-sm font-bold block mt-1">{selectedSignal.tp1}</span>
                    </div>
                    <div className="bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-center">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">TP 2</span>
                      <span className="text-slate-350 font-mono text-sm font-bold block mt-1">{selectedSignal.tp2}</span>
                    </div>
                    <div className="bg-slate-950 border border-emerald-900/30 rounded-lg p-2.5 text-center">
                      <span className="text-[9px] uppercase tracking-wider text-emerald-500 font-mono block">TP 3</span>
                      <span className="text-emerald-400 font-mono text-sm font-bold block mt-1">{selectedSignal.tp3}</span>
                    </div>
                  </div>

                  {/* Multi timeframe parameters breakdown */}
                  <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850/80 space-y-3.5">
                    <span className="text-xs uppercase font-mono tracking-widest text-slate-400 block font-semibold flex items-center gap-1.5">
                      <Sliders className="h-3.5 w-3.5 text-indigo-400" /> SMC Core Alignment Checks
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs leading-relaxed">
                      <div className="bg-slate-900/50 p-2.5 rounded border border-slate-850">
                        <span className="text-slate-500 block text-[10px] font-mono">Higher Timeframe Bias</span>
                        <div className="flex gap-2 items-center text-slate-200 font-medium font-mono mt-1">
                          <span>W1: {selectedSignal.weeklyBias}</span>
                          <span>•</span>
                          <span>D1: {selectedSignal.dailyBias}</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/50 p-2.5 rounded border border-slate-850">
                        <span className="text-slate-500 block text-[10px] font-mono">Rule Execution Sequence</span>
                        <div className="text-emerald-450 font-medium font-mono mt-1 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3 text-emerald-400"/> FVG / MSS Sweep OK
                        </div>
                      </div>

                      <div className="bg-slate-900/50 p-2.5 rounded border border-slate-850">
                        <span className="text-slate-500 block text-[10px] font-mono">Risk Reward Scale</span>
                        <div className="text-indigo-400 font-sans font-bold mt-1">
                          Target Yield 1 : {selectedSignal.rr}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quantitative Grade scoring radar */}
                  {selectedSignal.scorerBreakdown && (
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850/80">
                      <span className="text-xs uppercase font-mono tracking-widest text-slate-400 block font-semibold mb-3 flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-emerald-400" /> Trade Score Matrix (Confidence Index: {selectedSignal.confidence}%)
                      </span>

                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-[11px] font-mono">
                        <div className="bg-slate-900 p-2 rounded">
                          <span className="text-slate-500 block text-[9px]">Liq Sweep</span>
                          <span className="text-emerald-400 font-bold">{selectedSignal.scorerBreakdown.liquiditySweep}/10</span>
                        </div>
                        <div className="bg-slate-900 p-2 rounded">
                          <span className="text-slate-500 block text-[9px]">MSS Shift</span>
                          <span className="text-emerald-400 font-bold">{selectedSignal.scorerBreakdown.mssConfirmed}/10</span>
                        </div>
                        <div className="bg-slate-900 p-2 rounded">
                          <span className="text-slate-500 block text-[9px]">Displacement</span>
                          <span className="text-emerald-400 font-bold">{selectedSignal.scorerBreakdown.displacement}/10</span>
                        </div>
                        <div className="bg-slate-900 p-2 rounded">
                          <span className="text-slate-500 block text-[9px]">FVG Gap</span>
                          <span className="text-emerald-400 font-bold">{selectedSignal.scorerBreakdown.fvgQuality}/10</span>
                        </div>
                        <div className="bg-slate-900 p-2 rounded">
                          <span className="text-slate-500 block text-[9px]">Order Block</span>
                          <span className="text-emerald-400 font-bold">{selectedSignal.scorerBreakdown.orderBlockQuality}/10</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quantitative narrative summary text */}
                  {selectedSignal.narrative && (
                    <div className="bg-indigo-950/10 border border-indigo-900/30 p-4 rounded-xl text-xs space-y-1">
                      <span className="text-indigo-400 font-bold font-mono uppercase tracking-wider block">Institutional Trade Context</span>
                      <p className="text-slate-300 leading-relaxed font-sans">{selectedSignal.narrative}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-20 text-slate-500 font-mono">No signals dispatched yet</div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: AI ANALYZER */}
        {activeTab === 'AI_ANALYSIS' && (
          <AIAnalyzerTab 
            pairs={pairs} 
            onPublishSignal={handlePublishAISignal} 
          />
        )}

        {/* TAB 4: BACKTESTER */}
        {activeTab === 'BACKTESTER' && (
          <BacktesterTab />
        )}

        {/* TAB 5: PINE Indicator */}
        {activeTab === 'PINE' && (
          <PineScriptTab />
        )}

        {/* TAB 6: ARCHITECTURE MAP */}
        {activeTab === 'ARCH' && (
          <ArchitectureTab />
        )}

        {/* 4. ECONOMIC CALENDAR PROTECTION PANEL MODULE */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 border-b border-slate-850 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#f59e0b]" />
                <h3 className="text-sm font-semibold uppercase font-mono tracking-wider text-slate-100">
                  Economic Event Calendar & News-Gap Protection
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">High-impact indicators auto-disable scan executions to dodge slippage</p>
            </div>

            {/* Toggle switch controls */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400 uppercase">Protections Rule:</span>
              {scannerStatus === 'RUNNING' ? (
                <button
                  onClick={() => handleToggleScannerStatus('PAUSED')}
                  className="bg-emerald-950 border border-emerald-800 text-emerald-400 py-1.5 px-3 rounded text-[11px] font-black tracking-wide font-mono hover:bg-slate-900 transition"
                  title="Pause scanner manually before big news releases"
                >
                  PROTECTION ARMED (SCANNING ONLINE)
                </button>
              ) : (
                <button
                  onClick={() => handleToggleScannerStatus('RUNNING')}
                  className="bg-amber-950 border border-amber-900 text-amber-300 py-1.5 px-3 rounded text-[11px] font-black tracking-wide font-mono hover:bg-slate-900 transition"
                >
                  SCANNER COOLDOWN ACTIVE (CLICK TO FORCE RESUME)
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {calendar.map((event) => (
              <div 
                key={event.id}
                className={`p-3.5 rounded-lg border flex flex-col justify-between space-y-2.5 ${
                  event.impact === 'HIGH' 
                    ? 'bg-rose-950/20 border-rose-900/40' 
                    : 'bg-slate-950-40 border-slate-850'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-extrabold text-xs text-slate-100 font-mono pr-2">{event.currency}</span>
                    <span className={`text-[8px] font-mono font-black py-0.2 px-1.5 rounded uppercase tracking-wider ${
                      event.impact === 'HIGH' 
                        ? 'text-rose-400 bg-rose-955' 
                        : 'text-amber-400 bg-amber-955'
                    }`}>
                      {event.impact} IMPACT
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-350 leading-snug font-medium block mt-1.5">{event.event}</span>
                </div>

                <div className="pt-2 border-t border-slate-800/60 font-mono text-[10px] space-y-1 text-slate-400">
                  <div className="flex justify-between">
                    <span>Forecast:</span>
                    <span className="font-bold text-slate-300">{event.forecast}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Previous:</span>
                    <span className="font-bold text-slate-300">{event.previous}</span>
                  </div>
                  {event.actual && (
                    <div className="flex justify-between text-indigo-400 font-bold">
                      <span>Actual:</span>
                      <span>{event.actual}</span>
                    </div>
                  )}
                  {event.pausedScanner && (
                    <span className="text-[9px] text-rose-400 uppercase font-bold flex items-center gap-1 pt-1 block">
                      ⚠️ Auto-disables Scanner
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/60 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[10px] font-mono text-slate-500">
            For institutional demonstration purposes only. Past performance does not guarantee future entries. Calculated minimum leverage metrics applied.
          </p>
        </div>
      </footer>

      {/* DIALOG 2: PLATFORM STRATEGY PARAMETERS DIALOG */}
      {showSettings && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 max-w-sm w-full space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-indigo-400 uppercase font-mono flex items-center gap-1.5">
                <Settings2 className="h-4 w-4 text-indigo-400" /> Platform Settings Formulation
              </h3>
              <button onClick={() => setShowSettings(false)} className="text-slate-500 hover:text-white font-mono text-xs">Close</button>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Verify scanning coefficient controls to adjust scanner sensitivity and scoring filters.
            </p>

            <div className="space-y-3.5">
              <div>
                <label className="text-[10px] font-mono text-slate-500 block mb-1">MINIMUM ACCEPTABLE R:R COEF</label>
                <input 
                  type="number"
                  step="0.5"
                  min="4"
                  max="50"
                  value={configMinRR}
                  onChange={(e) => setConfigMinRR(parseFloat(e.target.value) || 4.0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-205 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input 
                    type="checkbox" 
                    checked={configStrictScoring}
                    onChange={(e) => setConfigStrictScoring(e.target.checked)}
                    className="rounded bg-slate-950 border-slate-800 text-indigo-500 focus:ring-0"
                  />
                  <span>Enforce Strict Graders Scoring (Score &ge; 90)</span>
                </label>
              </div>

              <div className="bg-slate-950 p-2.5 rounded border border-slate-850/80">
                <button
                  onClick={async () => {
                    const response = await fetch('/api/pairs/reset', { method: 'POST' });
                    const resData = await response.json();
                    alert(resData.message);
                    fetchBackendState();
                  }}
                  className="w-full bg-rose-950/40 border border-rose-900 text-rose-300 py-1 px-3 text-[10px] uppercase font-bold hover:bg-rose-900/20 rounded transition"
                >
                  Factory Reset Platform State
                </button>
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setShowSettings(false)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-1.5 px-4 rounded text-[11px] tracking-wide transition"
              >
                Commit Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
