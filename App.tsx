
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MacroStrip } from './components/MacroStrip';
import { OnChainSection } from './components/OnChainSection';
import { MarketChart } from './components/MarketChart';
import { OrderFlowSection } from './components/OrderFlowSection';
import { RiskRadar } from './components/RiskRadar';
import { fetchMacroData, fetchOnChainData, fetchMarketData, fetchOrderFlowData } from './services/api';
import { MacroData, OnChainMetric, Candle, OrderFlow } from './types';

const App: React.FC = () => {
  const [macro, setMacro] = useState<MacroData[]>([]);
  const [onChain, setOnChain] = useState<OnChainMetric[]>([]);
  const [market, setMarket] = useState<Candle[]>([]);
  const [orderFlow, setOrderFlow] = useState<OrderFlow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        const [m, oc, mk, of] = await Promise.all([
          fetchMacroData(),
          fetchOnChainData(),
          fetchMarketData(),
          fetchOrderFlowData()
        ]);
        setMacro(m);
        setOnChain(oc);
        setMarket(mk);
        setOrderFlow(of);
      } catch (err) {
        console.error("Initialization failed", err);
      } finally {
        setLoading(false);
      }
    };

    initApp();
    const interval = setInterval(initApp, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0e1117]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#F7931A] border-t-transparent rounded-full animate-spin"></div>
          <div className="text-[#F7931A] mono text-sm tracking-widest uppercase">Initializing AlphaRadar...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0e1117] text-gray-200">
      <Header />
      
      <main className="flex-1 p-4 flex flex-col gap-4 max-w-[1920px] mx-auto w-full">
        {/* Layer 1: Macro Liquidity */}
        <MacroStrip data={macro} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column: Layers 2 & 4 */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex-1 min-h-[400px]">
              <OnChainSection data={onChain} />
            </div>
            <div className="flex-1 min-h-[400px]">
              <OrderFlowSection data={orderFlow} />
            </div>
          </div>

          {/* Right Column: Layer 3 - Main Chart */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex-grow glass-card p-4 min-h-[600px] overflow-hidden">
               <MarketChart data={market} />
            </div>
          </div>
        </div>
      </main>

      {/* Layer 5: Risk Dashboard */}
      <RiskRadar macro={macro} orderFlow={orderFlow} />
      
      <footer className="p-4 border-t border-white/5 text-[10px] text-gray-500 flex justify-between uppercase mono">
        <div>AlphaRadar System Status: Online</div>
        <div>Binance Connectivity: Latency 12ms</div>
        <div>Last Updated: {new Date().toLocaleTimeString()}</div>
      </footer>
    </div>
  );
};

export default App;
