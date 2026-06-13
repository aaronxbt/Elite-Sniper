# 🎯 Smart Money Concepts (SMC) — Elite Sniper Scanner & AI Analyzer

A full-stack Institutional Market Structure Deconstruction, Signal Hub, and Live Execution Scanner. The framework uses an Express server backend powered by `@google/genai` fallback-resilient architectures and a High-Contrast Cosmic Slate UI React SPA frontend styled with Tailwind CSS.

---

## 🚀 Core Features

- **🧠 Live AI Market Analyzer**: Full top-down multi-timeframe deconstruction. Detects Order Blocks (OB), Market Structure Shifts (MSS), Displacement Fair Value Gaps (FVG), Optimal Trade Entry (OTE) discount boundaries, and Malaysian S&R fresh structures. Powered by redundant Gemini fallbacks (`gemini-3.5-flash`, `gemini-3.1-flash-lite`, and `gemini-flash-latest`).
- **🎯 Signal Hub & Sniper Scan**: Generates and lists high-probability execution set-ups validated strictly against a **1:4 minimum up to 1:50 maximum Risk-to-Reward (R:R) ratio** boundary requirement.
- **📰 Live Forex Factory Economic Calendar**: Synchronizes live high-impact financial releases directly from the Forex Factory feed (`https://nfs.forexfactory.com/ff_calendar_thisweek.xml`). 
  - **Dynamic Economic Protection**: Pauses running execution scanners automatically 15 minutes before/after major red-flag (`HIGH` impact) news releases to prevent toxic high-volatility execution slippage.
- **📈 Pine Script Generator**: Exports custom, compiled TradingView Pinescript indicators incorporating user-defined accepted R:R parameters, Malaysia S&R, and turtle soup liquidity checks.
- **🔔 Webhook Emulation**: Integrates built-in test structures to emulate real-time Telegram & Discord notification workflows directly from local setups.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: [React 19](https://react.dev/), [Vite 6](https://vite.dev/), [Tailwind CSS 4](https://tailwindcss.com/) (using `@tailwindcss/vite` compiler directives), and [Motion](https://motion.dev/) for fluid micro-animations.
- **Backend**: Node.js, [Express](https://expressjs.com/), [tsx](https://github.com/privatenumber/tsx) for fast TypeScript compilation in dev mode, and [esbuild](https://esbuild.github.io/) for high-speed bundled production compilation.
- **AI Agent Engine**: [Google GenAI SDK](https://github.com/google/generative-ai-js) (`@google/genai`).

---

## 💻 Localhost Setup & Installation

Follow these steps to run and test the Elite Sniper software smoothly on your local machine (`localhost`).

### 1. Prerequisites
Ensure you have the following software installed locally:
- **Node.js** (v18.x or higher recommended)
- **NPM** (v9.x or higher)

### 2. Download and Extract
- Clone this repository or download and extract the ZIP bundle:
  ```bash
  git clone https://github.com/YOUR_USERNAME/SMC-Elite-Sniper.git
  cd SMC-Elite-Sniper
  ```

### 3. Install Dependencies
Run npm install in the project root to install all required client-side and server-side libraries:
```bash
npm install
```

### 4. Set Up Environment Variables (`.env`)
Create an active environment configuration file named `.env` in the root directory. Follow the template provided inside `.env.example`:

```env
# Required: Your Google Gemini API Key for the AI Market Analyzer
GEMINI_API_KEY="AIzaSyYourActualGeminiKeyGoesHere"

# Optional: Your local app URL (Defaults to localhost mapping)
APP_URL="http://localhost:3000"
```

---

## 🕹️ Running the Application

This repository comes with preconfigured NPM scripts to handle development, compiler checks, bundling, and standalone execution.

### A. Development Mode
Launches the full-stack server on `localhost` with **live-reload / tsx** supporting hot updates to your TypeScript server files.
```bash
npm run dev
```
- **Access the App**: Open your browser to `http://localhost:3000`
- The dev proxy automatically routes backend API paths `/api/*` to our live Express services and serves frontend assets dynamically of our Vite workspace.

### B. Production Build & Execution
To compile a minimized, fast cold-start production bundle:

1. **Build the Application**:
   ```bash
   npm run build
   ```
   *This command runs two consecutive compiler steps:*
   - Compiles and minifies the reactive React/Tailwind frontend files into `dist/` using Vite.
   - Compiles and bundles the standalone backend TypeScript `server.ts` file into a self-contained, high-performance CommonJS file at `dist/server.cjs` using `esbuild`.

2. **Start the Production Server**:
   ```bash
   npm run start
   ```
   The application will start running instantly on port `3000`.

---

## ⚙️ Risk Management Parameters (1:4 to 1:50)

To maintain absolute institutional consistency, all modules in the software are bound to strict risk parameters:
- **Signal Generation**: Automatically scales target setup boundaries.
- **AI Quantitative Analysis**: When configuring manual prompts or deconstructing charts, targets always align from a minimum structure footprint of **1:4** up to a maximum premium sniper reach of **1:50**.
- **Pine Script Exporter**: Compiles indicators keeping the default risk threshold matching these boundaries.
