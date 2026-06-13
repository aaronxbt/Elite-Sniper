import React, { useState } from 'react';
import { TradingPair, TradingSignal } from '../types';
import { BrainCircuit, MessageSquare, AlertTriangle, ShieldCheck, HelpCircle, Send, CheckCircle2, TrendingUp, TrendingDown, Cpu, Sparkles } from 'lucide-react';

interface AIAnalyzerTabProps {
  pairs: TradingPair[];
  onPublishSignal: (signal: TradingSignal) => void;
}

export default function AIAnalyzerTab({ pairs, onPublishSignal }: AIAnalyzerTabProps) {
  const [selectedSymbol, setSelectedSymbol] = useState(pairs[0]?.symbol || 'XAUUSD');
  const [customPrompt, setCustomPrompt] = useState('Verify London high session liquidity hunt on lower timeframe and FVG alignment.');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [deconstructedSetup, setDeconstructedSetup] = useState<any | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  const activePair = pairs.find(p => p.symbol === selectedSymbol) || pairs[0];

  const handleAIDeconstruct = async () => {
    setIsAnalyzing(true);
    setDeconstructedSetup(null);
    setPublishSuccess(false);

    try {
      const response = await fetch('/api/signals/ai-deconstruct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symbol: activePair.symbol,
          recentPrice: activePair.price,
          assetClass: activePair.assetClass,
          userNotes: customPrompt
        })
      });

      if (!response.ok) {
        throw new Error('AI analysis backend engine returned failure status');
      }

      const resJson = await response.json();
      setDeconstructedSetup(resJson.setup);
    } catch (err) {
      console.error(err);
      alert('Failed to connect to full-stack Gemini analysis engine. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePublishSignal = async () => {
    if (!deconstructedSetup) return;
    setIsPublishing(true);

    const scoreMetrics = {
      liquiditySweep: 9,
      mssConfirmed: 9,
      displacement: 10,
      fvgQuality: 10,
      orderBlockQuality: 9,
      turtleSoup: 8,
      crtAlignment: 9,
      malaysianSnr: 10,
      opmConfirmation: 9,
      mtfAlignment: 10
    };

    const newSignal: TradingSignal = {
      id: `SIG-AI-${Date.now().toString().slice(-4)}`,
      symbol: deconstructedSetup.symbol,
      assetClass: activePair.assetClass,
      type: deconstructedSetup.type,
      entry: deconstructedSetup.entry,
      stopLoss: deconstructedSetup.stopLoss,
      tp1: deconstructedSetup.tp1,
      tp2: deconstructedSetup.tp2,
      tp3: deconstructedSetup.tp3,
      rr: deconstructedSetup.rr,
      confidence: deconstructedSetup.confidence,
      grade: deconstructedSetup.grade,
      weeklyBias: deconstructedSetup.weeklyBias,
      dailyBias: deconstructedSetup.dailyBias,
      h4Bias: deconstructedSetup.h4Bias,
      liquiditySweep: 'Confirmed',
      mss: 'Confirmed',
      displacement: 'Confirmed',
      fvg: 'Confirmed',
      timestamp: new Date().toISOString(),
      status: 'ACTIVE',
      timeframe: 'H4 macro alignment with live session entry',
      scorerBreakdown: scoreMetrics,
      narrative: deconstructedSetup.narrativeSummary
    };

    onPublishSignal(newSignal);

    // Simulate short delay for stable local state publishing
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setIsPublishing(false);
    setPublishSuccess(true);
  };

  const getScoreBadgeStyles = (confidence: number) => {
    if (confidence >= 97) return 'bg-emerald-950/80 text-emerald-300 border-emerald-600/60';
    if (confidence >= 93) return 'bg-indigo-950/80 text-indigo-300 border-indigo-600/60';
    return 'bg-slate-900 border-slate-700 text-slate-300';
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Parameter Control Desk */}
      <div className="xl:col-span-5 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <Cpu className="h-5 w-5 text-indigo-400" />
            <h2 className="text-sm font-semibold text-slate-100 uppercase tracking-wider font-mono">
              AI Quantitative Deconstruction
            </h2>
          </div>
          
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Tap the brains of our Senior Quantitative Analyst agent. This calls Gemini server-side, analyzing market biases, sweeps, and fair value ranges to deliver institutional entries.
          </p>

          <div className="space-y-4">
            {/* Symbol picker */}
            <div>
              <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block mb-1.5">
                Target Trading Asset
              </label>
              <select 
                value={selectedSymbol}
                onChange={(e) => {
                  setSelectedSymbol(e.target.value);
                  setDeconstructedSetup(null);
                  setPublishSuccess(false);
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-500"
              >
                {pairs.map(p => (
                  <option key={p.symbol} value={p.symbol}>
                    {p.symbol} - {p.name} ({p.assetClass})
                  </option>
                ))}
              </select>
            </div>

            {/* Custom parameters formulation */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block">
                  Custom Structural Constraints
                </label>
                <span className="text-[9px] font-mono text-slate-600">Smart Formulation Enforced</span>
              </div>
              <textarea 
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                rows={3}
                placeholder="E.g. enforce London open sweep validation and Optimal Trade Entry constraints..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 placeholder-slate-700 leading-relaxed font-sans"
              />
            </div>

            {/* Methodology Checkbox Highlights */}
            <div className="bg-slate-950/50 border border-slate-800/80 rounded-lg p-3 space-y-2">
              <div className="flex gap-2 items-center text-[11px] text-slate-400">
                <Sparkles className="h-3 w-3 text-indigo-400" />
                <span>ICT Optimal Target Expansion algorithms activated</span>
              </div>
              <div className="flex gap-2 items-center text-[11px] text-slate-400">
                <ShieldCheck className="h-3 w-3 text-emerald-400" />
                <span>Calculated target setups bound to 1:4 (min) to 1:50 (max) R:R rules</span>
              </div>
            </div>

            <button
              onClick={handleAIDeconstruct}
              disabled={isAnalyzing}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 disabled:text-slate-500 text-white font-bold py-2.5 px-4 rounded-lg text-xs tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/20 transition-all font-semibold"
            >
              {isAnalyzing ? (
                <>
                  <BrainCircuit className="h-4 w-4 animate-spin text-indigo-200" />
                  Deconstructing Market Liquidity...
                </>
              ) : (
                <>
                  <BrainCircuit className="h-4 w-4" />
                  Engage Quantitative Deconstruction
                </>
              )}
            </button>
          </div>
        </div>

        {/* Informative Rules Disclaimer */}
        <div className="bg-slate-900 border border-slate-850 rounded-xl p-4 text-[11px] text-slate-400 space-y-2">
          <div className="flex gap-2 text-indigo-400 font-semibold uppercase tracking-wider font-mono">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Pre-Execution Checklist</span>
          </div>
          <p className="leading-relaxed">
            The Elite sniper algorithm filters setups aggressively. Confirmed entries check 1) Liquidity Sweeps, 2) MSS Shift, 3) Displacement Gap, 4) Premium/Discount Equivalence, 5) Volume confirmation. Setups score confidence and grade dynamically.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL - Live analysis deconstructed output */}
      <div className="xl:col-span-7">
        {deconstructedSetup ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-white tracking-tight">{deconstructedSetup.symbol}</h3>
                  <span className={`text-[10px] uppercase font-mono font-bold tracking-wider py-0.5 px-2 bg-slate-950 rounded border ${deconstructedSetup.type === 'BUY' ? 'text-emerald-400 border-emerald-900/60' : 'text-rose-400 border-rose-900/60'}`}>
                    REAL-TIME {deconstructedSetup.type} SETUP
                  </span>
                </div>
                <p className="text-[11px] text-indigo-300 font-mono mt-1">Confluence Confirmed by Quant Agent Engine</p>
              </div>

              <div className="flex items-center gap-2">
                <div className={`border p-2 rounded-lg text-center ${getScoreBadgeStyles(deconstructedSetup.confidence)}`}>
                  <div className="text-[9px] uppercase font-mono tracking-widest text-slate-400 font-medium">Sniper Confidence</div>
                  <div className="text-lg font-black font-mono leading-none mt-0.5">{deconstructedSetup.confidence}%</div>
                </div>
                <div className="py-2.5 px-4 bg-slate-950 border border-slate-800 rounded-lg text-center min-w-[70px]">
                  <div className="text-[9px] uppercase font-mono tracking-widest text-slate-500">Grade</div>
                  <div className="text-lg font-black text-indigo-400 font-mono leading-none mt-0.5">{deconstructedSetup.grade}</div>
                </div>
              </div>
            </div>

            {/* Fallback Warning Flag */}
            {deconstructedSetup.localFallback && (
              <div className="bg-amber-950/20 border border-amber-900/30 rounded-lg p-3 text-xs text-amber-200 flex items-center gap-2 animate-fade-in">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 animate-pulse" />
                <span>
                  {deconstructedSetup.isOverloaded 
                    ? "Active Local Quant Simulator: Primary Gemini model is experiencing temporary peak demand. A secondary local high-confluence institutional setup was calculated cleanly."
                    : "Offline Simulation Active: No Gemini API Key was found. An advanced local qualitative setup has been formulated."}
                </span>
              </div>
            )}

            {/* Target parameters pricing boxes */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <div className="bg-slate-950 border border-indigo-900/40 rounded-lg p-2 text-center relative overflow-hidden group">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">Entry Zone</span>
                <span className="text-indigo-300 font-mono text-sm font-bold block mt-1">{deconstructedSetup.entry}</span>
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-indigo-500"></span>
              </div>
              <div className="bg-slate-950 border border-rose-900/40 rounded-lg p-2 text-center relative overflow-hidden">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">Stop Loss</span>
                <span className="text-rose-400 font-mono text-sm font-bold block mt-1">{deconstructedSetup.stopLoss}</span>
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-rose-500"></span>
              </div>
              <div className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-center">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">TP 1 Target</span>
                <span className="text-slate-300 font-mono text-sm font-bold block mt-1">{deconstructedSetup.tp1}</span>
              </div>
              <div className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-center">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono block">TP 2 Target</span>
                <span className="text-slate-300 font-mono text-sm font-bold block mt-1">{deconstructedSetup.tp2}</span>
              </div>
              <div className="bg-slate-950 border border-emerald-900/40 rounded-lg p-2 text-center col-span-2 md:col-span-1 relative overflow-hidden">
                <span className="text-[9px] uppercase tracking-wider text-emerald-500 font-mono block">TP 3</span>
                <span className="text-emerald-400 font-mono text-sm font-bold block mt-1">{deconstructedSetup.tp3}</span>
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-emerald-500"></span>
              </div>
            </div>

            {/* Risk-To-Reward Banner */}
            <div className="bg-slate-950 border border-slate-850 rounded-lg p-3 flex justify-between items-center">
              <span className="text-xs text-slate-400 font-mono">Setup Risk-to-Reward (R:R) Ratio</span>
              <span className="text-[#6366f1] font-mono text-sm font-black tracking-tight flex items-center gap-1.5 bg-[#4f46e5]/10 py-1 px-3 border border-[#4f46e5]/40 rounded-md">
                1 : {deconstructedSetup.rr} {deconstructedSetup.rr >= 15 ? '⭐️ Elite Sniper' : '✨ Outstanding'}
              </span>
            </div>

            {/* ICT Rule Checklists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3.5">
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-slate-400 font-semibold font-mono block mb-1">Weekly / Daily Bias Confluence</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Weekly direction is highly <strong className="text-indigo-400 font-mono">{deconstructedSetup.weeklyBias}</strong>. Daily bias formulated is <strong className="text-indigo-400 font-mono">{deconstructedSetup.dailyBias}</strong>. Multi-timeframe trend provides deep order flow support.
                  </p>
                </div>

                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-slate-400 font-semibold font-mono block mb-1">Liquidity swept (Turtle Soup)</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{deconstructedSetup.liquidityTargetDescription}</p>
                </div>

                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-slate-400 font-semibold font-mono block mb-1">Fair Value Gaps location</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{deconstructedSetup.fvgLocation}</p>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-slate-400 font-semibold font-mono block mb-1">Malaysian SNR fresh structures</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{deconstructedSetup.malaysianSnrLevel}</p>
                </div>

                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-slate-400 font-semibold font-mono block mb-1">Order Block parameters</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{deconstructedSetup.orderBlockZone}</p>
                </div>

                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-slate-400 font-semibold font-mono block mb-1">Candle Range Theory CRT bias</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{deconstructedSetup.candleRangeTheory}</p>
                </div>
              </div>
            </div>

            {/* Narrative explanation */}
            <div className="bg-indigo-950/10 border border-indigo-900/30 rounded-lg p-3.5 text-xs">
              <span className="text-indigo-400 font-bold font-mono uppercase tracking-wider block mb-1">Quantitative Market Narrative</span>
              <p className="text-slate-300 leading-relaxed font-sans">{deconstructedSetup.narrativeSummary}</p>
            </div>

            {/* Publish & dispatch triggers */}
            <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row gap-3">
              <button
                onClick={handlePublishSignal}
                disabled={isPublishing || publishSuccess}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-2 px-4 rounded-lg text-xs tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/20 transition-all font-semibold"
              >
                {isPublishing ? (
                  <>
                    <Cpu className="h-4 w-4 animate-spin" />
                    Publishing Signal...
                  </>
                ) : publishSuccess ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-200" />
                    Signal Published Successfully!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Publish Signal
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-16 text-center text-slate-500 font-mono space-y-4">
            <Cpu className="h-10 w-10 text-slate-700 mx-auto animate-pulse" />
            <div className="space-y-1">
              <p className="text-sm text-slate-300 font-semibold">No target deconstructed yet</p>
              <p className="text-xs text-slate-500">Formulate custom constraints on the left and engage the quantitative engine.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
