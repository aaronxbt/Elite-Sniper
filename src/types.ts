export type AssetClass = 'Forex' | 'Crypto';

export interface TradingPair {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  price: number;
  change24h: number;
  volume24h: number;
  spread: number;
  timeframeBias: {
    MN: 'Bullish' | 'Bearish' | 'Neutral';
    W1: 'Bullish' | 'Bearish' | 'Neutral';
    D1: 'Bullish' | 'Bearish' | 'Neutral';
    H4: 'Bullish' | 'Bearish' | 'Neutral';
    H1: 'Bullish' | 'Bearish' | 'Neutral';
    M15: 'Bullish' | 'Bearish' | 'Neutral';
    M5: 'Bullish' | 'Bearish' | 'Neutral';
    M1: 'Bullish' | 'Bearish' | 'Neutral';
  };
  volatility: 'Low' | 'Medium' | 'High';
  lastUpdated: string;
}

export interface ScoreMetrics {
  liquiditySweep: number; // 0-10
  mssConfirmed: number;    // 0-10
  displacement: number;    // 0-10
  fvgQuality: number;      // 0-10
  orderBlockQuality: number; // 0-10
  turtleSoup: number;      // 0-10
  crtAlignment: number;    // 0-10
  malaysianSnr: number;    // 0-10
  opmConfirmation: number; // 0-10
  mtfAlignment: number;    // 0-10
}

export interface TradingSignal {
  id: string;
  symbol: string;
  assetClass: AssetClass;
  type: 'BUY' | 'SELL';
  entry: number;
  stopLoss: number;
  tp1: number;
  tp2: number;
  tp3: number;
  rr: number; // Risk-To-Reward Ratio (e.g. 12 means 1:12)
  confidence: number; // Percentage
  grade: 'A+' | 'Institutional' | 'Elite';
  weeklyBias: 'Bullish' | 'Bearish';
  dailyBias: 'Bullish' | 'Bearish';
  h4Bias: 'Bullish' | 'Bearish';
  liquiditySweep: 'Confirmed' | 'Pending';
  mss: 'Confirmed' | 'Pending';
  displacement: 'Confirmed' | 'Pending';
  fvg: 'Confirmed' | 'Pending';
  timestamp: string;
  status: 'ACTIVE' | 'TP1_HIT' | 'TP2_HIT' | 'TP3_HIT' | 'SL_HIT' | 'CANCELLED';
  timeframe: string;
  scorerBreakdown?: ScoreMetrics;
  narrative?: string;
}

export interface EconomicEvent {
  id: string;
  time: string;
  currency: string;
  event: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  previous: string;
  forecast: string;
  actual?: string;
  pausedScanner: boolean;
}

export interface BacktestResult {
  totalTrades: number;
  winRate: number; // percentage
  profitFactor: number;
  maxDrawdown: number; // percentage
  avgRR: number;
  sharpeRatio: number;
  netProfit: number; // percentage
  equityCurve: { date: string; equity: number }[];
  trades: {
    date: string;
    pair: string;
    type: 'BUY' | 'SELL';
    rrd: number;
    outcome: 'TP3' | 'TP2' | 'TP1' | 'SL';
    profit: number; // %
  }[];
}
