import React from 'react';

interface TradingViewChartProps {
  symbol: string;
}

export default function TradingViewChart({ symbol }: TradingViewChartProps) {
  // Advanced mapping for TradingView exchange prefixes
  let tvSymbol = symbol;
  if (symbol.endsWith('USDT') || symbol.endsWith('USDT.P') || symbol.includes('USDT')) {
    tvSymbol = `BINANCE:${symbol}`;
  } else if (symbol === 'XAUUSD' || symbol === 'XAGUSD') {
    tvSymbol = `OANDA:${symbol}`;
  } else {
    tvSymbol = `FX_IDC:${symbol}`; // Use reliable FX feed
  }

  const iframeSrc = `https://s.tradingview.com/widgetembed/?symbol=${encodeURIComponent(tvSymbol)}&theme=dark&style=1&interval=60&timezone=Etc%2FUTC&locale=en`;

  return (
    <div className="tradingview-widget-container flex-1 min-h-[420px] w-full rounded-lg overflow-hidden border border-slate-900 bg-[#090d16]">
      <iframe
        title={`TradingView Chart - ${symbol}`}
        src={iframeSrc}
        style={{ width: '100%', height: '420px', border: 'none' }}
        allowFullScreen
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
