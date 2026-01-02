
import { MacroData, OnChainMetric, Candle, OrderFlow } from '../types';

export const fetchMacroData = async (): Promise<MacroData[]> => {
  // Simulate fetching DXY, US10Y, SPX, etc.
  return [
    { symbol: 'DXY', name: 'US Dollar Index', value: 104.21, change24h: 0.12, history: Array.from({length: 20}, () => 103 + Math.random() * 2) },
    { symbol: 'US10Y', name: 'US 10Y Yield', value: 4.32, change24h: -1.24, history: Array.from({length: 20}, () => 4 + Math.random() * 0.5) },
    { symbol: 'SPX', name: 'S&P 500 Index', value: 5982.10, change24h: 0.45, history: Array.from({length: 20}, () => 5800 + Math.random() * 300) },
    { symbol: 'VIX', name: 'Volatility Index', value: 14.21, change24h: -2.31, history: Array.from({length: 20}, () => 12 + Math.random() * 5) },
    { symbol: 'GOLD', name: 'Gold / USD', value: 2742.10, change24h: 0.08, history: Array.from({length: 20}, () => 2600 + Math.random() * 200) },
  ];
};

export const fetchOnChainData = async (): Promise<OnChainMetric[]> => {
  const basePrice = 98000;
  const baseRealized = 34000;
  return Array.from({ length: 30 }, (_, i) => ({
    timestamp: Date.now() - (30 - i) * 86400000,
    price: basePrice + Math.random() * 5000 - 2500,
    realizedPrice: baseRealized + i * 50,
    exchangeFlow: Math.random() * 1000 - 500
  }));
};

export const fetchMarketData = async (): Promise<Candle[]> => {
  const base = 98000;
  return Array.from({ length: 60 }, (_, i) => {
    const open = base + Math.sin(i / 5) * 2000 + Math.random() * 500;
    const close = open + (Math.random() * 600 - 300);
    return {
      time: Date.now() - (60 - i) * 3600000,
      open,
      high: Math.max(open, close) + Math.random() * 200,
      low: Math.min(open, close) - Math.random() * 200,
      close,
      volume: Math.random() * 1000
    };
  });
};

export const fetchOrderFlowData = async (): Promise<OrderFlow[]> => {
  let spot = 0;
  let perp = 0;
  return Array.from({ length: 50 }, (_, i) => {
    spot += Math.random() * 200 - 90;
    perp += Math.random() * 200 - 110;
    return {
      timestamp: Date.now() - (50 - i) * 600000,
      spotCvd: spot,
      perpCvd: perp,
      funding: 0.01 + (Math.random() * 0.005 - 0.0025)
    };
  });
};
