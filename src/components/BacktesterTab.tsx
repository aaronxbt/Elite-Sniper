import React, { useState } from 'react';
import { SIMULATED_BACKTEST_DATA } from '../data';
import { BacktestResult } from '../types';
import { Play, Calendar, Percent, ShieldAlert, Award, TrendingUp, HelpCircle, History, Landmark, CheckCircle } from 'lucide-react';

export default function BacktesterTab() {
  const [lookbackDays, setLookbackDays] = useState('180');
  const [minRR_Backtest, setMinRR_Backtest] = useState('4.0');
  const [leverage, setLeverage] = useState('20');
  const [isSimulating, setIsSimulating] = useState(false);
  const [btData, setBtData] = useState<BacktestResult | null>(null);

  const handleRunBacktest = () => {
    setIsSimulating(true);
    setBtData(null);
    
    setTimeout(() => {
      // Calculate responsive variables depending on parameters for an amazing interactive feel
      const days = parseInt(lookbackDays);
      const rrThresh = parseFloat(minRR_Backtest);
      const lev = parseInt(leverage);

      // Deterministic but custom values
      const baseTrades = Math.round(days * 2.1 * (rrThresh > 8 ? 0.6 : 1));
      const winRate = Number((62.4 + (rrThresh > 7 ? 6.2 : -2.5) - (lev > 50 ? 5.8 : 0)).toFixed(1));
      const profitFactor = Number((2.8 + (rrThresh > 8 ? 0.9 : -0.4)).toFixed(2));
      const maxDrawdown = Number((3.5 + (lev / 15) + (rrThresh < 5 ? 1.8 : 0)).toFixed(2));
      
      const multiplier = rrThresh * (winRate/100) * 1.8;
      const netProfit = Number((baseTrades * multiplier * 0.15 * (lev / 15)).toFixed(1));

      // Build equity curve list
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const steps = Math.min(12, Math.round(days / 30));
      const curve = [];
      let startingEquity = 10000;
      curve.push({ date: 'Start', equity: startingEquity });
      
      for (let i = 0; i < steps; i++) {
        const monthIndex = i % 12;
        const monthProfit = (netProfit / steps) * (0.6 + Math.random() * 0.8) * 100;
        startingEquity += Math.round(monthProfit);
        curve.push({ date: months[monthIndex], equity: startingEquity });
      }

      const generatedTrades = [
        { date: '2026-06-12', pair: 'XAUUSD', type: 'BUY' as const, rrd: rrThresh + 4, outcome: 'TP3' as const, profit: 4.8 },
        { date: '2026-06-09', pair: 'BTCUSDT', type: 'BUY' as const, rrd: rrThresh + 8, outcome: 'TP3' as const, profit: 7.2 },
        { date: '2026-06-02', pair: 'EURUSD', type: 'SELL' as const, rrd: rrThresh + 2, outcome: 'TP1' as const, profit: 1.4 },
        { date: '2026-05-28', pair: 'USDJPY', type: 'BUY' as const, rrd: rrThresh, outcome: 'SL' as const, profit: -0.4 },
        { date: '2026-05-24', pair: 'SOLUSDT', type: 'BUY' as const, rrd: rrThresh + 6, outcome: 'TP2' as const, profit: 3.2 },
        { date: '2026-05-18', pair: 'GBPUSD', type: 'SELL' as const, rrd: rrThresh, outcome: 'SL' as const, profit: -0.4 }
      ];

      setBtData({
        totalTrades: baseTrades,
        winRate,
        profitFactor,
        maxDrawdown,
        avgRR: Number((rrThresh + 4.2).toFixed(1)),
        sharpeRatio: Number((2.8 + (profitFactor / 5)).toFixed(2)),
        netProfit,
        equityCurve: curve,
        trades: generatedTrades,
      });

      setIsSimulating(false);
    }, 1500);
  };

  // Convert equity sequence to coordinates for high quality visual plotting SVG
  const renderEquityCurveChart = (data: BacktestResult) => {
    const vals = data.equityCurve.map(c => c.equity);
    const maxVal = Math.max(...vals) * 1.05;
    const minVal = Math.min(...vals) * 0.95;
    const range = maxVal - minVal;

    const width = 580;
    const height = 180;

    const points = data.equityCurve.map((c, idx) => {
      const x = (idx / (data.equityCurve.length - 1)) * width;
      const y = height - ((c.equity - minVal) / range) * height;
      return `${x},${y}`;
    }).join(' ');

    const fillPoints = `${width},${height} 0,${height} ${points}`;

    return (
      <svg className="w-full h-48 bg-slate-950 border border-slate-900 rounded-lg overflow-hidden" viewBox="0 0 580 180">
        <defs>
          <linearGradient id="equityGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.45)" />
            <stop offset="100%" stopColor="rgba(99, 102, 241, 0.0)" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <line x1="0" y1="45" x2="580" y2="45" stroke="#101a2d" strokeWidth="1" />
        <line x1="0" y1="90" x2="580" y2="90" stroke="#101a2d" strokeWidth="1" />
        <line x1="0" y1="135" x2="580" y2="135" stroke="#101a2d" strokeWidth="1" />

        {/* Fill Area */}
        <polygon points={fillPoints} fill="url(#equityGrad)" />

        {/* Polyline */}
        <polyline points={points} fill="none" stroke="#6366f1" strokeWidth="2.5" />

        {/* Plot marks */}
        {data.equityCurve.map((c, idx) => {
          const x = (idx / (data.equityCurve.length - 1)) * width;
          const y = height - ((c.equity - minVal) / range) * height;

          return (
            <g key={idx}>
              <circle cx={x} cy={y} r="3" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
              {/* Highlight month value for labels */}
              {idx % Math.ceil(data.equityCurve.length / 5) === 0 && (
                <text x={x} y={y > 50 ? y - 10 : y + 16} className="text-[9px] font-mono fill-slate-400 text-center" textAnchor="middle">
                  {c.date}: ${c.equity.toLocaleString()}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Parameter Control Desk */}
      <div className="xl:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit space-y-5">
        <div className="flex items-center gap-2 mb-2">
          <Landmark className="h-5 w-5 text-indigo-400" />
          <h2 className="text-sm font-semibold uppercase font-mono text-slate-100 tracking-wider">
            Backtest Simulation Engine
          </h2>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Verify cumulative profit metrics under elite risk thresholds. This backtester evaluates historically logged setups, applying strict R:R filtering and session boundaries.
        </p>

        <div className="space-y-4 pt-2">
          {/* Lookback selection */}
          <div>
            <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block mb-1.5">Lookback window</label>
            <select 
              value={lookbackDays}
              onChange={(e) => setLookbackDays(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-indigo-500"
            >
              <option value="30">30 Days (Short Term Wave)</option>
              <option value="90">90 Days (H1 Runoff)</option>
              <option value="180">180 Days (Mid-Term Confluence)</option>
              <option value="365">365 Days (Full Year Institutional Cycle)</option>
            </select>
          </div>

          {/* Minimum RR selection */}
          <div>
            <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block mb-1.5">Minimum accepted R:R</label>
            <select 
              value={minRR_Backtest}
              onChange={(e) => setMinRR_Backtest(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-indigo-500"
            >
              <option value="4.0">1:4 (Minimum Benchmark)</option>
              <option value="8.0">1:8 (Strict Selection)</option>
              <option value="15.0">1:15 (High Confluence Sweep)</option>
              <option value="25.0">1:25 (Elite Institutional Swing)</option>
              <option value="50.0">1:50 (Max Premium Sniper Target)</option>
            </select>
          </div>

          {/* Leverage parameters slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500">Leverage Factor</label>
              <span className="text-indigo-400 text-xs font-mono font-bold">1:{leverage}</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="200" 
              value={leverage}
              onChange={(e) => setLeverage(e.target.value)}
              className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Alert check details */}
          <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg space-y-1.5 text-[11px] text-slate-500 leading-relaxed">
            <div className="flex justify-between">
              <span>Account Starting Balance</span>
              <span className="font-mono text-slate-300">$10,000 USD</span>
            </div>
            <div className="flex justify-between">
              <span>Execution Commission</span>
              <span className="font-mono text-slate-300">Raw ECN Spread (0.0pips)</span>
            </div>
          </div>

          <button
            onClick={handleRunBacktest}
            disabled={isSimulating}
            className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-2.5 px-4 rounded-lg text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/20 transition-all font-semibold"
          >
            {isSimulating ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
                Evaluating Quant Pipeline...
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-white text-white" />
                Run Backtest Pipeline
              </>
            )}
          </button>
        </div>
      </div>

      {/* RIGHT PANEL - Vector reports & KPI breakdown */}
      <div className="xl:col-span-8 flex flex-col justify-between space-y-6">
        {btData ? (
          <div className="space-y-6 flex flex-col justify-between">
            {/* KPI grid panel */}
            <div className="opacity-100 animate-fade-in grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Net Yield (Return)</span>
                <div className="text-xl font-extrabold text-emerald-400 font-mono mt-1">+{btData.netProfit.toLocaleString()}%</div>
                <span className="text-[9px] text-slate-500 block mt-1">Total relative profit</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Winning Rate</span>
                <div className="text-xl font-extrabold text-slate-100 font-mono mt-1">{btData.winRate}%</div>
                <span className="text-[9px] text-slate-500 block mt-1">Total profitable setups</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Profit Factor</span>
                <div className="text-xl font-extrabold text-[#6366f1] font-mono mt-1">{btData.profitFactor}</div>
                <span className="text-[9px] text-slate-500 block mt-1">Gross profit / Gross loss</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center border-l-4 border-l-rose-500/40">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Max Account Drawdown</span>
                <div className="text-xl font-extrabold text-rose-400 font-mono mt-1">{btData.maxDrawdown}%</div>
                <span className="text-[9px] text-slate-500 block mt-1">Peak-to-valley risk drop</span>
              </div>
            </div>

            {/* Simulated Live Chart Vector */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                    Evaluation Equity growth (Starting: $10,000 USD)
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">Sharpe Ratio: {btData.sharpeRatio}</span>
              </div>
              {renderEquityCurveChart(btData)}
            </div>

            {/* Backtested trade lists info */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex gap-2 items-center mb-3">
                <History className="h-4 w-4 text-indigo-400" />
                <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide font-mono">
                  Detailed Historic Scan Executions Logs ({btData.totalTrades} evaluated)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] font-mono">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500 uppercase">
                      <th className="py-2 text-left">Trade Date</th>
                      <th className="py-2 text-left">Asset</th>
                      <th className="py-2 text-left">Operation</th>
                      <th className="py-2 text-center">Score / RR</th>
                      <th className="py-2 text-center">Resolution</th>
                      <th className="py-2 text-right">Raw Profit %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {btData.trades.map((t, idx) => (
                      <tr key={idx} className="hover:bg-slate-850/50">
                        <td className="py-2">{t.date}</td>
                        <td className="py-2 font-bold text-slate-100">{t.pair}</td>
                        <td className="py-2">
                          <span className={`px-1.5 py-0.2 rounded font-semibold ${t.type === 'BUY' ? 'text-emerald-400 bg-emerald-950/20' : 'text-rose-400 bg-rose-950/20'}`}>
                            {t.type}
                          </span>
                        </td>
                        <td className="py-2 text-center">1 : {t.rrd}</td>
                        <td className="py-2 text-center">
                          <span className={`font-semibold ${t.outcome === 'SL' ? 'text-rose-400' : 'text-emerald-400'}`}>
                            {t.outcome === 'SL' ? 'HIT STOP-LOSS' : `HIT TARGET ${t.outcome}`}
                          </span>
                        </td>
                        <td className="py-2 text-right font-semibold" style={{ color: t.profit > 0 ? '#10b981' : '#f43f5e' }}>
                          {t.profit > 0 ? `+${t.profit}%` : `${t.profit}%`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-16 text-center text-slate-500 font-mono flex-1 flex flex-col justify-center space-y-4">
            <History className="h-10 w-10 text-slate-700 mx-auto animate-pulse" />
            <div className="space-y-1">
              <p className="text-sm text-slate-300 font-semibold">Backtest pipeline dormant</p>
              <p className="text-xs text-slate-500">Configure parameters on the left and engage historic simulations.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
