import { TradingPair, TradingSignal, EconomicEvent, BacktestResult } from './types';

export const INITIAL_PAIRS: TradingPair[] = [
  // Forex Instruments
  {
    symbol: 'EURUSD',
    name: 'Euro / US Dollar',
    assetClass: 'Forex',
    price: 1.08542,
    change24h: 0.12,
    volume24h: 247000000,
    spread: 0.00004,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Neutral',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'Low',
    lastUpdated: '12:05:14',
  },
  {
    symbol: 'GBPUSD',
    name: 'Pound Sterling / US Dollar',
    assetClass: 'Forex',
    price: 1.26410,
    change24h: -0.28,
    volume24h: 185000000,
    spread: 0.00006,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bearish',
      H4: 'Bearish',
      H1: 'Bearish',
      M15: 'Neutral',
      M5: 'Bearish',
      M1: 'Bearish',
    },
    volatility: 'Medium',
    lastUpdated: '12:05:01',
  },
  {
    symbol: 'AUDUSD',
    name: 'Australian Dollar / US Dollar',
    assetClass: 'Forex',
    price: 0.65825,
    change24h: 0.45,
    volume24h: 92000000,
    spread: 0.00008,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Neutral',
      M1: 'Bullish',
    },
    volatility: 'Medium',
    lastUpdated: '12:04:55',
  },
  {
    symbol: 'NZDUSD',
    name: 'New Zealand Dollar / US Dollar',
    assetClass: 'Forex',
    price: 0.60920,
    change24h: 0.18,
    volume24h: 68000000,
    spread: 0.00010,
    timeframeBias: {
      MN: 'Bearish',
      W1: 'Bearish',
      D1: 'Neutral',
      H4: 'Bullish',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'Medium',
    lastUpdated: '12:04:42',
  },
  {
    symbol: 'USDJPY',
    name: 'US Dollar / Japanese Yen',
    assetClass: 'Forex',
    price: 151.825,
    change24h: -0.52,
    volume24h: 310000000,
    spread: 0.012,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bearish',
      H4: 'Bearish',
      H1: 'Bearish',
      M15: 'Bearish',
      M5: 'Bearish',
      M1: 'Bearish',
    },
    volatility: 'High',
    lastUpdated: '12:05:12',
  },
  {
    symbol: 'XAUUSD',
    name: 'Gold Spot / US Dollar',
    assetClass: 'Forex',
    price: 2342.50,
    change24h: 1.45,
    volume24h: 420000000,
    spread: 0.18,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Neutral',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:05:15',
  },
  {
    symbol: 'XAGUSD',
    name: 'Silver Spot / US Dollar',
    assetClass: 'Forex',
    price: 27.840,
    change24h: 0.95,
    volume24h: 140000000,
    spread: 0.015,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Neutral',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:04:22',
  },
  {
    symbol: 'USDCAD',
    name: 'US Dollar / Canadian Dollar',
    assetClass: 'Forex',
    price: 1.36142,
    change24h: -0.08,
    volume24h: 88000000,
    spread: 0.00009,
    timeframeBias: {
      MN: 'Bearish',
      W1: 'Bearish',
      D1: 'Neutral',
      H4: 'Bearish',
      H1: 'Bullish',
      M15: 'Neutral',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'Low',
    lastUpdated: '12:03:19',
  },
  // Crypto Instruments
  {
    symbol: 'BTCUSDT.P',
    name: 'Bitcoin (Perpetual Future)',
    assetClass: 'Crypto',
    price: 68425.50,
    change24h: 3.12,
    volume24h: 1850000000,
    spread: 1.50,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:05:15',
  },
  {
    symbol: 'ETHUSDT.P',
    name: 'Ethereum (Perpetual Future)',
    assetClass: 'Crypto',
    price: 3512.40,
    change24h: 1.84,
    volume24h: 940000000,
    spread: 0.15,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Neutral',
      M15: 'Neutral',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:05:11',
  },
  {
    symbol: 'SOLUSDT.P',
    name: 'Solana (Perpetual Future)',
    assetClass: 'Crypto',
    price: 168.45,
    change24h: 6.85,
    volume24h: 620000000,
    spread: 0.04,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Neutral',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:05:13',
  },
  {
    symbol: 'BNBUSDT.P',
    name: 'BNB (Perpetual Future)',
    assetClass: 'Crypto',
    price: 584.20,
    change24h: 0.45,
    volume24h: 120000000,
    spread: 0.12,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Neutral',
      H4: 'Bearish',
      H1: 'Neutral',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'Medium',
    lastUpdated: '12:04:01',
  },
  {
    symbol: 'PEPEUSDT.P',
    name: 'Pepe (Perpetual Future)',
    assetClass: 'Crypto',
    price: 0.00001250,
    change24h: 14.52,
    volume24h: 780000000,
    spread: 0.00000001,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:05:02',
  },
  {
    symbol: 'WIFUSDT.P',
    name: 'dogwifhat (Perpetual Future)',
    assetClass: 'Crypto',
    price: 2.8540,
    change24h: 8.12,
    volume24h: 240000000,
    spread: 0.0005,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Neutral',
      H1: 'Bullish',
      M15: 'Bullish',
      M5: 'Neutral',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:05:08',
  },
  {
    symbol: 'SUIUSDT.P',
    name: 'Sui (Perpetual Future)',
    assetClass: 'Crypto',
    price: 1.4520,
    change24h: 5.75,
    volume24h: 310000000,
    spread: 0.0002,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Neutral',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'High',
    lastUpdated: '12:04:31',
  },
  {
    symbol: 'FETUSDT.P',
    name: 'Artificial Superintelligence (Perp)',
    assetClass: 'Crypto',
    price: 1.6540,
    change24h: -2.35,
    volume24h: 190000000,
    spread: 0.0005,
    timeframeBias: {
      MN: 'Bearish',
      W1: 'Bearish',
      D1: 'Neutral',
      H4: 'Bearish',
      H1: 'Bearish',
      M15: 'Neutral',
      M5: 'Neutral',
      M1: 'Bearish',
    },
    volatility: 'High',
    lastUpdated: '12:04:15',
  },
  {
    symbol: 'ONDOUSDT.P',
    name: 'Ondo Finance (Perpetual Future)',
    assetClass: 'Crypto',
    price: 0.9575,
    change24h: 4.12,
    volume24h: 150000000,
    spread: 0.0001,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Bullish',
      H4: 'Bullish',
      H1: 'Neutral',
      M15: 'Bullish',
      M5: 'Bullish',
      M1: 'Bullish',
    },
    volatility: 'Medium',
    lastUpdated: '12:03:59',
  },
  {
    symbol: 'TONUSDT.P',
    name: 'Toncoin (Perpetual Future)',
    assetClass: 'Crypto',
    price: 7.2450,
    change24h: -0.85,
    volume24h: 220000000,
    spread: 0.0010,
    timeframeBias: {
      MN: 'Bullish',
      W1: 'Bullish',
      D1: 'Neutral',
      H4: 'Bearish',
      H1: 'Neutral',
      M15: 'Neutral',
      M5: 'Bearish',
      M1: 'Bearish',
    },
    volatility: 'Medium',
    lastUpdated: '12:03:55',
  }
];

export const INITIAL_SIGNALS: TradingSignal[] = [
  {
    id: 'SIG-2026-001',
    symbol: 'XAUUSD',
    assetClass: 'Forex',
    type: 'BUY',
    entry: 2342.50,
    stopLoss: 2334.20,
    tp1: 2355.00,
    tp2: 2365.00,
    tp3: 2375.00,
    rr: 12.0,
    confidence: 96,
    grade: 'Institutional',
    weeklyBias: 'Bullish',
    dailyBias: 'Bullish',
    h4Bias: 'Bullish',
    liquiditySweep: 'Confirmed',
    mss: 'Confirmed',
    displacement: 'Confirmed',
    fvg: 'Confirmed',
    timestamp: '2026-06-13T08:15:00Z',
    status: 'ACTIVE',
    timeframe: 'H4 top-down through M15 entry',
    scorerBreakdown: {
      liquiditySweep: 10,
      mssConfirmed: 10,
      displacement: 9,
      fvgQuality: 10,
      orderBlockQuality: 9,
      turtleSoup: 8,
      crtAlignment: 9,
      malaysianSnr: 10,
      opmConfirmation: 9,
      mtfAlignment: 10,
    },
    narrative: 'Asian High Liquidity tapped. Drastic displacement upwards during London Open, displacing structure with high volume. Premium zone cooled back to 0.618 Fib equilibrium forming a pristine OTE coinciding with an H1 Bullish Fair Value Gap and a Malaysian strong zone support. Top tier trade context.'
  },
  {
    id: 'SIG-2026-002',
    symbol: 'BTCUSDT.P',
    assetClass: 'Crypto',
    type: 'BUY',
    entry: 68150.00,
    stopLoss: 67750.00,
    tp1: 69500.00,
    tp2: 70500.00,
    tp3: 72000.00,
    rr: 9.62,
    confidence: 98,
    grade: 'Elite',
    weeklyBias: 'Bullish',
    dailyBias: 'Bullish',
    h4Bias: 'Bullish',
    liquiditySweep: 'Confirmed',
    mss: 'Confirmed',
    displacement: 'Confirmed',
    fvg: 'Confirmed',
    timestamp: '2026-06-13T07:22:00Z',
    status: 'ACTIVE',
    timeframe: 'DAILY structural bias executed on M15',
    scorerBreakdown: {
      liquiditySweep: 10,
      mssConfirmed: 10,
      displacement: 10,
      fvgQuality: 10,
      orderBlockQuality: 10,
      turtleSoup: 9,
      crtAlignment: 10,
      malaysianSnr: 9,
      opmConfirmation: 10,
      mtfAlignment: 10,
    },
    narrative: 'Stop hunt swept the pre-session cluster low at 67.8k. Sudden displacement back up broke the swing high on high volume. A dual-timeframe Fair Value Gap (H1/M15 overlap) established institutional support. Ready for high range expansion.'
  },
  {
    id: 'SIG-2026-003',
    symbol: 'EURUSD',
    assetClass: 'Forex',
    type: 'BUY',
    entry: 1.08250,
    stopLoss: 1.08180,
    tp1: 1.08600,
    tp2: 1.08900,
    tp3: 1.09200,
    rr: 13.5,
    confidence: 95,
    grade: 'Institutional',
    weeklyBias: 'Bullish',
    dailyBias: 'Bullish',
    h4Bias: 'Bullish',
    liquiditySweep: 'Confirmed',
    mss: 'Confirmed',
    displacement: 'Confirmed',
    fvg: 'Confirmed',
    timestamp: '2026-06-12T19:45:00Z',
    status: 'TP2_HIT',
    timeframe: 'H1 bias down to M5 entries',
    scorerBreakdown: {
      liquiditySweep: 9,
      mssConfirmed: 9,
      displacement: 9,
      fvgQuality: 10,
      orderBlockQuality: 9,
      turtleSoup: 8,
      crtAlignment: 9,
      malaysianSnr: 10,
      opmConfirmation: 9,
      mtfAlignment: 10,
    },
    narrative: 'A clean Turtle Soup pattern below London Lows. Liquidity swept, immediate Market Structure Shift on the M5 chart. Entry filled exactly at the 1.0825 breaker block, quickly expanding to secure TP1 and TP2.'
  }
];

export const INITIAL_ECONOMIC_EVENTS: EconomicEvent[] = [
  {
    id: 'E-01',
    time: '2026-06-13T13:30:00Z',
    currency: 'USD',
    event: 'CPI (Consumer Price Index) MoM / YoY',
    impact: 'HIGH',
    previous: '0.3%',
    forecast: '0.4%',
    pausedScanner: true
  },
  {
    id: 'E-02',
    time: '2026-06-15T18:00:00Z',
    currency: 'USD',
    event: 'FOMC Economic Projections & Press Conference',
    impact: 'HIGH',
    previous: '5.50%',
    forecast: '5.50%',
    pausedScanner: true
  },
  {
    id: 'E-03',
    time: '2026-06-19T12:30:00Z',
    currency: 'USD',
    event: 'NFP (Non-Farm Employment Change) & Unemployment Rate',
    impact: 'HIGH',
    previous: '175K',
    forecast: '185K',
    pausedScanner: true
  },
  {
    id: 'E-04',
    time: '2026-06-13T12:30:00Z',
    currency: 'CAD',
    event: 'BOC Governor Macklem Speaks',
    impact: 'MEDIUM',
    previous: '-',
    forecast: '-',
    pausedScanner: false
  },
  {
    id: 'E-05',
    time: '2026-06-13T10:00:00Z',
    currency: 'GBP',
    event: 'GDP MoM (Gross Domestic Product)',
    impact: 'MEDIUM',
    previous: '0.1%',
    forecast: '0.2%',
    actual: '0.3%',
    pausedScanner: false
  }
];

export const SIMULATED_BACKTEST_DATA: BacktestResult = {
  totalTrades: 384,
  winRate: 67.4,
  profitFactor: 3.42,
  maxDrawdown: 4.85,
  avgRR: 11.2,
  sharpeRatio: 3.14,
  netProfit: 142.60,
  equityCurve: [
    { date: 'Jan', equity: 10000 },
    { date: 'Feb', equity: 11200 },
    { date: 'Mar', equity: 13100 },
    { date: 'Apr', equity: 12800 },
    { date: 'May', equity: 15400 },
    { date: 'Jun', equity: 18900 },
    { date: 'Jul', equity: 21250 },
    { date: 'Aug', equity: 20400 },
    { date: 'Sep', equity: 22800 },
    { date: 'Oct', equity: 24700 },
    { date: 'Nov', equity: 26100 },
    { date: 'Dec', equity: 29800 },
    { date: 'Jan (2026)', equity: 32400 },
    { date: 'Feb', equity: 35100 },
    { date: 'Mar', equity: 38500 },
    { date: 'Apr', equity: 42100 },
    { date: 'May', equity: 44260 }
  ],
  trades: [
    { date: '2026-06-12', pair: 'XAUUSD', type: 'BUY', rrd: 12.0, outcome: 'TP3', profit: 4.8 },
    { date: '2026-06-11', pair: 'EURUSD', type: 'SELL', rrd: 8.5, outcome: 'TP2', profit: 2.1 },
    { date: '2026-06-10', pair: 'BTCUSDT', type: 'BUY', rrd: 15.0, outcome: 'TP3', profit: 6.0 },
    { date: '2026-06-08', pair: 'GBPUSD', type: 'BUY', rrd: 7.2, outcome: 'SL', profit: -0.4 },
    { date: '2026-06-07', pair: 'SOLUSDT', type: 'SELL', rrd: 11.4, outcome: 'TP3', profit: 4.56 },
    { date: '2026-06-05', pair: 'XAUUSD', type: 'SELL', rrd: 9.0, outcome: 'TP1', profit: 1.2 },
    { date: '2026-06-04', pair: 'USDJPY', type: 'BUY', rrd: 6.0, outcome: 'SL', profit: -0.4 }
  ]
};

export const PINE_SCRIPT_CODE = `//@version=5
indicator("Elite Sniper - Institutional FVG & Order Block Engine", overlay=true, max_boxes_count=500, max_lines_count=500)

// ==========================================
// Elite Sniper Logic Parameter Controls
// ==========================================
min_rr_allowed    = input.float(4.0, "Minimum R:R Threshold", minval=4.0, group="Risk Control")
strict_grading     = input.bool(true, "Enforce Strict Scoring Rules (Score > 90)", group="Grader")
fvg_threshold_pct = input.float(0.05, "Fair Value Gap Size Min % Of Candle", group="ICT Settings")
use_turtle_soup   = input.bool(true, "Detect Turtle Soup Liquidity Swaps", group="SMC Patterns")
malaysian_snr_en  = input.bool(true, "Enable Malaysian S&R Fresh Zone Verification", group="Malaysian SNR")

// ==========================================
// Market Structure Shift & Break Of Structure
// ==========================================
var int high_len = 10
var int low_len  = 10
swing_high = ta.pivothigh(high, high_len, high_len)
swing_low  = ta.pivotlow(low, low_len, low_len)

// Keep track of latest swings for Liquidity sweeps
var float last_swing_high = na
var float last_swing_low  = na
if not na(swing_high)
    last_swing_high := swing_high
if not na(swing_low)
    last_swing_low := swing_low

// Sweep Condition (Turtle Soup)
bool sweep_high = false
bool sweep_low = false
if use_turtle_soup and not na(last_swing_high) and high > last_swing_high and close < last_swing_high
    sweep_high := true
if use_turtle_soup and not na(last_swing_low) and low < last_swing_low and close > last_swing_low
    sweep_low := true

// ==========================================
// Fair Value Gap (FVG) Detection
// ==========================================
bool fvg_bullish = false
bool fvg_bearish = false
float fvg_top = na
float fvg_bottom = na

// Bullish FVG: Low(3) > High(1)
if (low[0] > high[2]) and (close[1] > open[1])
    fvg_bullish := true
    fvg_top := low[0]
    fvg_bottom := high[2]

// Bearish FVG: High(3) < Low(1)
if (high[0] < low[2]) and (close[1] < open[1])
    fvg_bearish := true
    fvg_top := low[2]
    fvg_bottom := high[0]

// Draw structures
if fvg_bullish
    box.new(left=bar_index-2, top=fvg_top, right=bar_index+5, bottom=fvg_bottom, 
            bgcolor=color.new(color.green, 90), border_color=color.green, 
            border_style=line.style_dashed, text="Bullish FVG")

if fvg_bearish
    box.new(left=bar_index-2, top=fvg_top, right=bar_index+5, bottom=fvg_bottom, 
            bgcolor=color.new(color.red, 90), border_color=color.red, 
            border_style=line.style_dashed, text="Bearish FVG")

// ==========================================
// Order Block Mapping
// ==========================================
var box last_bullish_ob = na
var box last_bearish_ob = na

bool ob_bullish = ta.crossover(close, last_swing_high) // MSS Confirmed
bool ob_bearish = ta.crossunder(close, last_swing_low)  // MSS Confirmed

if ob_bullish and not na(last_swing_low)
    last_bullish_ob := box.new(left=bar_index-15, top=open[1], right=bar_index, bottom=low[1],
                               bgcolor=color.new(color.blue, 85), border_color=color.blue,
                               text="Bullish OB - Institutional Support")

if ob_bearish and not na(last_swing_high)
    last_bearish_ob := box.new(left=bar_index-15, top=last_swing_high, right=bar_index, bottom=close[1],
                               bgcolor=color.new(color.purple, 85), border_color=color.purple,
                               text="Bearish OB - Institutional Supply")

// Trigger execution alerts
plotshape(sweep_low and ob_bullish, "Elite Buy Signal Trigger", shape.triangleup, location.belowbar, color.green, size=size.normal)
plotshape(sweep_high and ob_bearish, "Elite Sell Signal Trigger", shape.triangledown, location.abovebar, color.red, size=size.normal)
`;

export const DOCKER_DEPLOYMENT_BLUEPRINT = `version: "3.8"

services:
  # Fast API Python Core Engine
  fastapi_engine:
    build:
      context: ./elite_sniper_backend
      dockerfile: Dockerfile
    container_name: sniper-engine
    env_file:
      - .env
    ports:
      - "8000:8000"
    volumes:
      - ./elite_sniper_backend:/app
    depends_on:
      - postgres_db
      - redis_queue

  # PostgreSQL Persistent Store
  postgres_db:
    image: postgres:15-alpine
    container_name: sniper-postgres
    environment:
      POSTGRES_DB: elite_sniper_db
      POSTGRES_USER: quant_admin
      POSTGRES_PASSWORD: sniper_secure_pwd_2026
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  # Redis Multi-timeframe Message Bus
  redis_queue:
    image: redis:7-alpine
    container_name: sniper-redis
    ports:
      - "6379:6379"

  # Celery Async Distributed Worker
  celery_scanner:
    build:
      context: ./elite_sniper_backend
    container_name: sniper-celery-worker
    command: celery -A tasks worker --loglevel=info -c 8
    env_file:
      - .env
    depends_on:
      - redis_queue
      - postgres_db

  # Frontend Dashboard
  node_frontend:
    build:
      context: ./elite_sniper_frontend
    container_name: sniper-frontend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - fastapi_engine

volumes:
  pgdata:
`;

export const PYTHON_ARCHITECTURE_BLUEPRINT = `├── elite_sniper_platform
│   ├── config.py                 # System and leverage constants
│   ├── main.py                   # FastAPI application initialization
│   ├── tasks.py                  # Celery background scanner runner loops
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── market_feed.py        # TradingView WebSocket Client parser
│   │   ├── liquidity_analyzer.py # High/Low Sweep and Stop Hunt algorithm
│   │   ├── order_flow.py         # Institutional Order Blocks & FVG engine
│   │   ├── scoring_engine.py     # Quantitative Grade calculator (A+/Elite)
│   │   └── notification.py       # Async Telegram/Discord webhook dispatcher
│   │
│   ├── database/
│   │   ├── __init__.py
│   │   ├── connection.py         # Postgres Engine & Redis Pool state
│   │   └── models.py             # Drizzle/SQLAlchemy equivalent schemas
│   │
│   ├── backtester/
│   │   ├── __init__.py
│   │   └── quantitative_engine.py# Historic vectorized strategy evaluations
│   │
│   └── tests/
│       ├── test_scanners.py
│       └── test_methodologies.py
`;
