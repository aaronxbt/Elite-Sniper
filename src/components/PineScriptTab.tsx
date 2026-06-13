import React, { useState } from 'react';
import { PINE_SCRIPT_CODE } from '../data';
import { Copy, Check, Download, Info, Terminal, Settings } from 'lucide-react';

export default function PineScriptTab() {
  const [copied, setCopied] = useState(false);
  const [minRR_Pine, setMinRR_Pine] = useState<number>(4.0);
  const [strictScoring, setStrictScoring] = useState<boolean>(true);
  const [malaysianSnr, setMalaysianSnr] = useState<boolean>(true);
  const [fvgThreshold, setFvgThreshold] = useState<number>(0.05);

  const handleCopy = () => {
    navigator.clipboard.writeText(getRebuiltPineCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getRebuiltPineCode = () => {
    // Dynamic Parameter Injection of user options direct into the Pine Script custom view
    let code = PINE_SCRIPT_CODE;
    
    // Replace param inputs matching rebuilt code
    code = code.replace(
      'input.float(5.0, "Minimum R:R Threshold"',
      `input.float(${minRR_Pine.toFixed(1)}, "Minimum R:R Threshold"`
    );
    code = code.replace(
      'input.bool(true, "Enforce Strict Scoring Rules (Score > 90)"',
      `input.bool(${strictScoring ? 'true' : 'false'}, "Enforce Strict Scoring Rules (Score > 90)"`
    );
    code = code.replace(
      'input.bool(true, "Enable Malaysian S&R Fresh Zone Verification"',
      `input.bool(${malaysianSnr ? 'true' : 'false'}, "Enable Malaysian S&R Fresh Zone Verification"`
    );
    code = code.replace(
      'input.float(0.05, "Fair Value Gap Size Min % Of Candle"',
      `input.float(${fvgThreshold.toFixed(2)}, "Fair Value Gap Size Min % Of Candle"`
    );

    return code;
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([getRebuiltPineCode()], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "EliteSniper_Indicator.pine";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Script parametizer dashboard */}
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Settings className="h-5 w-5 text-indigo-400" />
            <h2 className="text-sm font-semibold uppercase font-mono text-slate-100 tracking-wider">
              Pine Script Parametizer
            </h2>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Configure risk filters and sweep sensitivities dynamically. This parameters injector modifies indicator coefficients inside the TradingView Pine Script block below.
          </p>

          <div className="space-y-4 pt-2">
            {/* Min RR Selection */}
            <div>
              <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block mb-1">
                Pine Min Accepted R:R
              </label>
              <input 
                type="number" 
                step="0.5"
                min="4"
                max="50"
                value={minRR_Pine}
                onChange={(e) => setMinRR_Pine(parseFloat(e.target.value) || 4.0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Threshold Percent */}
            <div>
              <label className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block mb-1">
                FVG Minimum Candle Size %
              </label>
              <input 
                type="number" 
                step="0.01"
                min="0.01"
                max="0.50"
                value={fvgThreshold}
                onChange={(e) => setFvgThreshold(parseFloat(e.target.value) || 0.05)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Logical check flags */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input 
                  type="checkbox" 
                  checked={strictScoring}
                  onChange={(e) => setStrictScoring(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-indigo-500 focus:ring-0"
                />
                <span>Enforce Strict Grades (A+/Elite)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input 
                  type="checkbox" 
                  checked={malaysianSnr}
                  onChange={(e) => setMalaysianSnr(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-indigo-500 focus:ring-0"
                />
                <span>Enable Malaysian SNR Validation</span>
              </label>
            </div>
          </div>
        </div>

        {/* Informational Installation Guides */}
        <div className="bg-slate-900 border border-slate-850 rounded-xl p-5 space-y-3 font-sans text-xs text-slate-400">
          <div className="flex gap-2 text-indigo-400 font-semibold uppercase tracking-wider font-mono">
            <Info className="h-4 w-4" />
            <span>How to load in TradingView</span>
          </div>
          <ol className="list-decimal pl-4 space-y-2 leading-relaxed">
            <li>Copy the parameterized Pine Script from the compiled viewer.</li>
            <li>Open target chart on <strong className="text-slate-200">TradingView</strong>.</li>
            <li>Navigate to the bottom panel and select the <strong className="text-slate-200">Pine Editor</strong> tab.</li>
            <li>Paste copied code and click <strong className="text-slate-200">Save</strong>.</li>
            <li>Tap <strong className="text-slate-200">Add to chart</strong> to start rendering FVG and Order Block supports.</li>
          </ol>
        </div>
      </div>

      {/* CODE VIEWER AND EDITOR PANEL */}
      <div className="xl:col-span-8 flex flex-col justify-between bg-slate-900 border border-slate-800 rounded-xl p-5 font-mono">
        {/* Header toolbar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">
              EliteSniper_Indicator.pine (TradingView v5)
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 py-1 px-3 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-[11px] font-bold text-slate-300 rounded transition"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied Script
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Script
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 py-1 px-3 bg-indigo-950/40 hover:bg-indigo-950/60 border border-indigo-900/60 text-[11px] font-bold text-indigo-300 rounded transition"
            >
              <Download className="h-3.5 w-3.5" />
              Download Script
            </button>
          </div>
        </div>

        {/* Script Viewer Area */}
        <div className="flex-1 bg-slate-950 border border-slate-900 rounded-lg p-4 font-mono text-[11px] text-slate-300 overflow-y-auto max-h-[480px] custom-scrollbar trailing-space">
          <pre className="whitespace-pre">{getRebuiltPineCode()}</pre>
        </div>
      </div>
    </div>
  );
}
