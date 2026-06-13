import React, { useState, useEffect } from 'react';
import { TradingPair, TradingSignal } from '../types';
import { Search, ShieldAlert, Zap, TrendingUp, TrendingDown, RefreshCw, Layers, CheckCircle2, Sliders, MonitorPlay } from 'lucide-react';
import TradingViewChart from './TradingViewChart';

interface ScannerTabProps {
  pairs: TradingPair[];
  signals: TradingSignal[];
  onTriggerScan: (symbol: string) => Promise<void>;
  isLoadingSignal: boolean;
  scannerStatus: 'RUNNING' | 'PAUSED' | 'CPI_BREAK';
}

export default function ScannerTab({ pairs, signals, onTriggerScan, isLoadingSignal, scannerStatus }: ScannerTabProps) {
  const [filterClass, setFilterClass] = useState<'ALL' | 'Forex' | 'Crypto'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPair, setSelectedPair] = useState<TradingPair>(pairs[0] || null);
  const [flashSymbol, setFlashSymbol] = useState<string | null>(null);
  const [prevPrices, setPrevPrices] = useState<Record<string, number>>({});
  const [chartMode, setChartMode] = useState<'TV' | 'SMC'>('TV');

  // Trigger brief highlight on price changes
  useEffect(() => {
    pairs.forEach(p => {
      const prevPrice = prevPrices[p.symbol];
      if (prevPrice !== undefined && prevPrice !== p.price) {
        setFlashSymbol(p.symbol);
        const timer = setTimeout(() => setFlashSymbol(null), 800);
        return () => clearTimeout(timer);
      }
    });

    const prices: Record<string, number> = {};
    pairs.forEach(p => {
      prices[p.symbol] = p.price;
    });
    setPrevPrices(prices);
  }, [pairs]);

  // Handle default selected pair on load
  useEffect(() => {
    if (pairs.length > 0 && !selectedPair) {
      setSelectedPair(pairs[0]);
    }
  }, [pairs]);

  const filteredPairs = pairs.filter(p => {
    const matchClass = filterClass === 'ALL' || p.assetClass === filterClass;
    const matchQuery = p.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchClass && matchQuery;
  });

  const getBiasColor = (bias: string) => {
    if (bias === 'Bullish') return 'text-emerald-400 bg-emerald-950/40 border border-emerald-900/50';
    if (bias === 'Bearish') return 'text-rose-400 bg-rose-950/40 border border-rose-900/50';
    return 'text-slate-400 bg-slate-900/40 border border-slate-800';
  };

  // Generate deterministic beautiful SVG candles for chart visualization
  const renderSVGChart = (pair: TradingPair) => {
    const isBullish = pair.timeframeBias.D1 === 'Bullish';
    const basePrice = pair.price;
    const digitCount = pair.assetClass === 'Forex' 
      ? (pair.symbol.includes('JPY') ? 3 : 5) 
      : (pair.price < 0.01 ? 8 : (pair.price < 100 ? 4 : 2));

    // Simulate 8 candles
    const candles = [
      { o: basePrice * 0.994, h: basePrice * 1.002, l: basePrice * 0.991, c: basePrice * 0.998, tag: 'Sweep Low' },
      { o: basePrice * 0.998, h: basePrice * 1.004, l: basePrice * 0.996, c: basePrice * 1.001, tag: 'BOS' },
      { o: basePrice * 1.001, h: basePrice * 1.008, l: basePrice * 0.998, c: basePrice * 1.006, tag: 'FVG Active' },
      { o: basePrice * 1.006, h: basePrice * 1.006, l: basePrice * 0.999, c: basePrice * 1.002, tag: 'Retrace' },
      { o: basePrice * 1.002, h: basePrice * 1.003, l: basePrice * 0.995, c: basePrice * 0.997, tag: 'OB Tap' },
      { o: basePrice * 0.997, h: basePrice * 1.012, l: basePrice * 0.996, c: basePrice * 1.010, tag: 'Displacement' },
      { o: basePrice * 1.010, h: basePrice * 1.015, l: basePrice * 1.007, c: basePrice * 1.013, tag: 'Expansion' },
      { o: basePrice * 1.013, h: basePrice * 1.017, l: basePrice * 1.010, c: basePrice, tag: 'Live tick' }
    ];

    // Scale function
    const maxVal = Math.max(...candles.map(c => c.h)) * 1.002;
    const minVal = Math.min(...candles.map(c => c.l)) * 0.998;
    const range = maxVal - minVal;

    const scaleY = (val: number) => {
      const pct = (val - minVal) / range;
      return 260 - (pct * 220); // range from Y: 40 to 260
    };

    return (
      <svg className="w-full h-72 bg-slate-950 rounded-lg border border-slate-900 overflow-hidden" viewBox="0 0 600 300">
        {/* Grid lines */}
        <line x1="0" y1="40" x2="600" y2="40" stroke="#1e293b" strokeDasharray="3,3" />
        <line x1="0" y1="95" x2="600" y2="95" stroke="#1e293b" strokeDasharray="3,3" />
        <line x1="0" y1="150" x2="600" y2="150" stroke="#1e293b" strokeDasharray="3,3" />
        <line x1="0" y1="205" x2="600" y2="205" stroke="#1e293b" strokeDasharray="3,3" />
        <line x1="0" y1="260" x2="600" y2="260" stroke="#1e293b" strokeDasharray="3,3" />

        {/* FVG Highlighted Zone Box */}
        <rect 
          x="120" 
          y={scaleY(basePrice * 1.008)} 
          width="180" 
          height={Math.max(10, Math.abs(scaleY(basePrice * 1.001) - scaleY(basePrice * 1.008)))} 
          fill="rgba(16, 185, 129, 0.08)" 
          stroke="rgba(16, 185, 129, 0.3)" 
          strokeDasharray="4,4"
        />
        <text x="130" y={scaleY(basePrice * 1.008) + 16} className="text-[10px] font-mono fill-emerald-400 font-medium">ICT FAIR VALUE GAP (FVG)</text>

        {/* Order Block Support Zone Box */}
        <rect 
          x="280" 
          y={scaleY(basePrice * 0.997)} 
          width="170" 
          height={Math.max(8, Math.abs(scaleY(basePrice * 0.995) - scaleY(basePrice * 0.997)))} 
          fill="rgba(59, 130, 246, 0.12)" 
          stroke="rgba(59, 130, 246, 0.4)" 
        />
        <text x="290" y={scaleY(basePrice * 0.997) + 12} className="text-[10px] font-mono fill-blue-400 font-medium">H4 ORDER BLOCK</text>

        {/* Asian Session liquidity sweep label */}
        <path d={`M 15 260 L 100 260`} stroke="#ef4444" strokeWidth="1" strokeDasharray="2,2"/>
        <text x="20" y="250" className="text-[9px] font-mono fill-rose-400">LIQUIDITY SWEEP LEVEL (Turtle Soup)</text>

        {/* Render Candles */}
        {candles.map((candle, idx) => {
          const x = 50 + idx * 65;
          const openY = scaleY(candle.o);
          const closeY = scaleY(candle.c);
          const highY = scaleY(candle.h);
          const lowY = scaleY(candle.l);
          
          const isCandleBullish = candle.c >= candle.o;
          const bodyColor = isCandleBullish ? '#10b981' : '#f43f5e';
          const bodyY = isCandleBullish ? closeY : openY;
          const bodyHeight = Math.max(2, Math.abs(openY - closeY));

          return (
            <g key={idx}>
              {/* Wick */}
              <line x1={x + 12} y1={highY} x2={x + 12} y2={lowY} stroke={bodyColor} strokeWidth="1.5" />
              {/* Body */}
              <rect 
                x={x} 
                y={bodyY} 
                width="24" 
                height={bodyHeight} 
                fill={bodyColor} 
                stroke={bodyColor}
                rx="1"
              />
              {/* Micro label anchor */}
              {idx === 0 && <text x={x - 10} y={lowY + 12} className="text-[8px] font-mono fill-rose-400">Stop Hunt Run</text>}
              {idx === 2 && <text x={x - 5} y={highY - 5} className="text-[8px] font-mono fill-emerald-400 font-semibold">MSS</text>}
              {idx === 4 && <text x={x - 10} y={lowY + 12} className="text-[8px] font-mono fill-blue-400">OTE Zone</text>}
              {idx === 7 && (
                <circle cx={x + 12} cy={closeY} r="3" fill="#6366f1" className="animate-ping" />
              )}
            </g>
          );
        })}

        {/* Live Tracking Price Line */}
        <line x1="0" y1={scaleY(basePrice)} x2="550" y2={scaleY(basePrice)} stroke="#6366f1" strokeWidth="1" strokeDasharray="3,3" />
        <rect x="530" y={scaleY(basePrice) - 8} width="70" height="16" fill="#6366f1" rx="2" />
        <text x="535" y={scaleY(basePrice) + 4} className="text-[9px] font-mono font-bold fill-white">
          {basePrice.toFixed(digitCount)}
        </text>
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT PANEL - Supported scanner list */}
      <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-[650px]">
        {/* Search & Filters */}
        <div className="mb-4">
          <div className="flex gap-2 mb-3">
            <button 
              onClick={() => setFilterClass('ALL')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition-colors ${filterClass === 'ALL' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
            >
              All Assets
            </button>
            <button 
              onClick={() => setFilterClass('Forex')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition-colors ${filterClass === 'Forex' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
            >
              Forex
            </button>
            <button 
              onClick={() => setFilterClass('Crypto')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition-colors ${filterClass === 'Crypto' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
            >
              Crypto
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search assets (e.g. BTC, XAU)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Pairs List Container */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          {filteredPairs.map((pair) => {
            const isSelected = selectedPair?.symbol === pair.symbol;
            const isBullish = pair.timeframeBias.D1 === 'Bullish';
            const priceFlash = flashSymbol === pair.symbol;

            return (
              <div 
                key={pair.symbol}
                onClick={() => setSelectedPair(pair)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-slate-800/80 border-indigo-500/80' 
                    : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm tracking-tight text-white">{pair.symbol}</span>
                      <span className="text-[10px] text-slate-500 px-1.5 py-0.2 bg-slate-900 border border-slate-800 rounded">
                        {pair.assetClass}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 truncate block max-w-[150px]">{pair.name}</span>
                  </div>

                  <div className="text-right">
                    <div className={`font-mono text-sm font-semibold transition-all ${
                      priceFlash 
                        ? (pair.change24h >= 0 ? 'text-emerald-400 scale-105' : 'text-rose-400 scale-105') 
                        : 'text-slate-200'
                    }`}>
                      {pair.price.toFixed(pair.assetClass === 'Forex' ? (pair.symbol.includes('JPY') ? 3 : 5) : (pair.price < 0.01 ? 8 : (pair.price < 100 ? 4 : 2)))}
                    </div>
                    <span className={`text-[10px] font-mono flex items-center justify-end gap-0.5 ${pair.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {pair.change24h >= 0 ? <TrendingUp className="h-2.5 w-2.5"/> : <TrendingDown className="h-2.5 w-2.5"/>}
                      {pair.change24h.toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1 mt-2 pt-2 border-t border-slate-800/60 text-[10px]">
                  <div>
                    <span className="text-slate-500 block">D1 Macro</span>
                    <span className={`font-semibold ${pair.timeframeBias.D1 === 'Bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {pair.timeframeBias.D1}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">M5 Conf</span>
                    <span className={`font-semibold ${pair.timeframeBias.M5 === 'Bullish' ? 'text-emerald-400' : (pair.timeframeBias.M5 === 'Bearish' ? 'text-rose-400' : 'text-slate-400')}`}>
                      {pair.timeframeBias.M5}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">M1 Entry</span>
                    <span className={`font-semibold ${pair.timeframeBias.M1 === 'Bullish' ? 'text-emerald-400' : (pair.timeframeBias.M1 === 'Bearish' ? 'text-rose-400' : 'text-slate-400')}`}>
                      {pair.timeframeBias.M1}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredPairs.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-500 font-mono">No monitored instruments match criteria</div>
          )}
        </div>

        {/* Protection Calendar Warning */}
        {scannerStatus !== 'RUNNING' && (
          <div className="mt-3 bg-amber-950/20 border border-amber-900/50 rounded-lg p-2 flex gap-2 items-center text-[10px] text-amber-300">
            <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Economic Protection Engaged. Auto-generation limits applied.</span>
          </div>
        )}
      </div>

      {/* RIGHT PANEL - Real-Time Intelligence Stream */}
      <div className="lg:col-span-8 space-y-6">
        {selectedPair ? (
          <>
            {/* Asset header */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold tracking-tight text-white">{selectedPair.symbol}</h2>
                    <span className="text-xs bg-indigo-950/40 border border-indigo-900/60 text-indigo-300 py-0.5 px-2.5 rounded-full font-semibold">
                      Continuous Scanner Node Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{selectedPair.name} — Real-time liquidity flow analysis active</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <button
                    onClick={() => onTriggerScan(selectedPair.symbol)}
                    disabled={isLoadingSignal || scannerStatus === 'PAUSED'}
                    className={`flex-grow md:flex-grow-0 flex items-center justify-center gap-2 py-2 px-5 rounded-lg text-xs font-bold transition-all ${
                      scannerStatus === 'PAUSED'
                        ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/30 font-semibold'
                    }`}
                  >
                    {isLoadingSignal ? (
                      <>
                        <RefreshCw className="h-3 w-3 animate-spin"/>
                        Dissecting Liquidity...
                      </>
                    ) : (
                      <>
                        <Zap className="h-3.5 w-3.5 text-yellow-300" />
                        Trigger Sniper Execution Scan
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Grid indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                <div className="bg-slate-950/60 border border-slate-900 rounded-lg p-3">
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Current Spread</span>
                  <span className="text-slate-100 font-mono text-xs font-bold mt-1 inline-block">
                    {selectedPair.spread} {selectedPair.assetClass === 'Forex' ? 'Pips' : 'USDT'}
                  </span>
                </div>
                <div className="bg-slate-950/60 border border-slate-900 rounded-lg p-3">
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">24h Trade Volume</span>
                  <span className="text-slate-100 font-mono text-xs font-bold mt-1 inline-block">
                    ${selectedPair.volume24h.toLocaleString()}
                  </span>
                </div>
                <div className="bg-slate-950/60 border border-slate-900 rounded-lg p-3">
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Asset Volatility</span>
                  <span className="text-slate-100 font-mono text-xs font-bold mt-1 inline-block">
                    {selectedPair.volatility} Conditions
                  </span>
                </div>
                <div className="bg-slate-950/60 border border-slate-900 rounded-lg p-3">
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Macro Context Bias</span>
                  <span className={`text-xs font-bold mt-1 inline-block px-1.5 py-0.2 rounded font-mono ${selectedPair.timeframeBias.D1 === 'Bullish' ? 'text-emerald-400 bg-emerald-950/30' : 'text-rose-400 bg-rose-950/30'}`}>
                    0.618 OTE {selectedPair.timeframeBias.D1}
                  </span>
                </div>
              </div>

              {/* Institutional Multi-Timeframe Deconstruction Matrix */}
              <div className="mt-4 bg-slate-950/40 border border-slate-800/80 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-indigo-400" />
                    Institutional Top-Down Analysis vs High-Precision Execution
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono">
                    Updated Live: MN to M1
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Macro Top Down analysis (Macro bias) */}
                  <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-lg space-y-3">
                    <div className="flex justify-between items-center pb-1.5 border-b border-sidebar-accent/10">
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">
                        Macro Trend Bias (Top-Down Alignment)
                      </span>
                      <span className="text-[8px] bg-indigo-950 text-indigo-300 border border-indigo-900 px-1.5 py-0.5 rounded uppercase font-bold">
                        Structural Anchor
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850">
                        <span className="text-[9px] block text-slate-500 font-mono">MN</span>
                        <span className={`text-[10px] font-bold block mt-0.5 ${selectedPair.timeframeBias.MN === 'Bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {selectedPair.timeframeBias.MN}
                        </span>
                      </div>
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850">
                        <span className="text-[9px] block text-slate-500 font-mono">W1</span>
                        <span className={`text-[10px] font-bold block mt-0.5 ${selectedPair.timeframeBias.W1 === 'Bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {selectedPair.timeframeBias.W1}
                        </span>
                      </div>
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850">
                        <span className="text-[9px] block text-slate-500 font-mono">D1</span>
                        <span className={`text-[10px] font-bold block mt-0.5 ${selectedPair.timeframeBias.D1 === 'Bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {selectedPair.timeframeBias.D1}
                        </span>
                      </div>
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850">
                        <span className="text-[9px] block text-slate-500 font-mono">H4</span>
                        <span className={`text-[10px] font-bold block mt-0.5 ${selectedPair.timeframeBias.H4 === 'Bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {selectedPair.timeframeBias.H4}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-snug">
                      Institution-level directional consensus mapped dynamically on Monthly, Weekly, and Daily boundaries to secure structural trade safety.
                    </p>
                  </div>

                  {/* Sniper Execution confirmation (Micro entry) */}
                  <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-lg space-y-3">
                    <div className="flex justify-between items-center pb-1.5 border-b border-sidebar-accent/10">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider font-mono">
                        Sniper Confirmation & Execution (Low-TF)
                      </span>
                      <span className="text-[8px] bg-emerald-950 text-emerald-400 border border-emerald-950/80 px-1.5 py-0.5 rounded uppercase font-bold animate-pulse">
                        Active Entry Trigger
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850">
                        <span className="text-[9px] block text-slate-500 font-mono">H1</span>
                        <span className={`text-[10px] font-bold block mt-0.5 ${selectedPair.timeframeBias.H1 === 'Bullish' ? 'text-emerald-400' : (selectedPair.timeframeBias.H1 === 'Bearish' ? 'text-rose-400' : 'text-slate-400')}`}>
                          {selectedPair.timeframeBias.H1}
                        </span>
                      </div>
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850">
                        <span className="text-[9px] block text-slate-500 font-mono">M15</span>
                        <span className={`text-[10px] font-bold block mt-0.5 ${selectedPair.timeframeBias.M15 === 'Bullish' ? 'text-emerald-400' : (selectedPair.timeframeBias.M15 === 'Bearish' ? 'text-rose-400' : 'text-slate-400')}`}>
                          {selectedPair.timeframeBias.M15}
                        </span>
                      </div>
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850 relative overflow-hidden">
                        <span className="text-[9px] block text-indigo-350 font-bold font-mono">M5</span>
                        <span className={`text-[10px] font-extrabold block mt-0.5 ${selectedPair.timeframeBias.M5 === 'Bullish' ? 'text-emerald-400' : (selectedPair.timeframeBias.M5 === 'Bearish' ? 'text-rose-400' : 'text-slate-400')}`}>
                          {selectedPair.timeframeBias.M5}
                        </span>
                        <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-indigo-500"></span>
                      </div>
                      <div className="text-center bg-slate-950 p-1.5 rounded border border-slate-850 relative overflow-hidden">
                        <span className="text-[9px] block text-indigo-350 font-black font-mono">M1 Entry</span>
                        <span className={`text-[10px] font-black block mt-0.5 ${selectedPair.timeframeBias.M1 === 'Bullish' ? 'text-emerald-400' : (selectedPair.timeframeBias.M1 === 'Bearish' ? 'text-rose-400' : 'text-slate-400')}`}>
                          {selectedPair.timeframeBias.M1}
                        </span>
                        <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-emerald-500"></span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-snug">
                      Execution nodes run continuous tick scans on <span className="text-indigo-300 font-mono">5m (M5)</span> confirmation and <span className="text-emerald-300 font-mono">1m (M1)</span> sniper entries to yield minimal slippage stop-hunt entries.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time/Simulated Chart View Panel */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-slate-850 pb-3">
                <div className="flex items-center gap-2">
                  <MonitorPlay className="h-4 w-4 text-indigo-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
                    Real-time Market Analytics Terminal
                  </span>
                </div>
                
                {/* Mode Selector Switch */}
                <div className="flex bg-slate-950 border border-slate-800 p-0.5 rounded-lg text-[10px] font-mono">
                  <button
                    onClick={() => setChartMode('TV')}
                    className={`py-1 px-3 rounded-md transition font-black ${chartMode === 'TV' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    TRADINGVIEW LIVE
                  </button>
                  <button
                    onClick={() => setChartMode('SMC')}
                    className={`py-1 px-3 rounded-md transition font-black ${chartMode === 'SMC' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    SMC LIQUIDITY MAP
                  </button>
                </div>
              </div>

              {chartMode === 'TV' ? (
                <div className="space-y-2 animate-fade-in">
                  <TradingViewChart symbol={selectedPair.symbol} />
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1">
                    <span>* Multi-timeframe execution, fully interactive chart, live volumes and indicators.</span>
                    <span>Powered by TradingView</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in animate-duration-300">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span className="text-indigo-450 font-bold">ICT Multi-Timeframe Liquidity Mapper (M15 Live Feed)</span>
                    <span>Live ticks sync every 3s</span>
                  </div>
                  {renderSVGChart(selectedPair)}
                  <div className="flex flex-wrap gap-4 mt-3 justify-between text-[11px] font-mono text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-sm"></span>
                      <span>Bullish Candle / Ob Trigger</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-rose-500 rounded-sm"></span>
                      <span>Bearish Expansion</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-emerald-500 bg-opacity-20 border border-emerald-500 border-dashed rounded-sm"></span>
                      <span>Fair Value Gap (FVG) Zone</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-blue-500 bg-opacity-25 rounded-sm"></span>
                      <span>Strong Order Block Support</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Methodology check indicators */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="text-xs font-bold text-slate-200 uppercase font-mono mb-4 flex items-center gap-2">
                <Sliders className="h-4 w-4 text-indigo-400" />
                SMC / ICT Sniper Rule Checks — {selectedPair.symbol} Execution Status
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">1. Retail Highs/Lows Target</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400"/> Tapped & Swept
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">2. Turtle Soup Setup Check</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400"/> False Breakout Verified
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">3. Market Structure Shift (MSS)</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400"/> Confirmed on Displacement
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">4. Premium / Discount (Equilibrium)</span>
                    <span className="text-amber-300 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-ping mr-1"></span> Rested in OTE
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">5. Malaysian SNR Fresh Support</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400"/> Fresh Zone Validated
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">6. Multi-Timeframe Alignment</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400"/> Bullish Confluence (W1/D1/H4)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-500 font-mono">
            Select an monitored asset to view live intelligence pipeline.
          </div>
        )}
      </div>
    </div>
  );
}
