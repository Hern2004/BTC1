
export interface MacroData {
  symbol: string;
  name: string;
  value: number;
  change24h: number;
  history: number[];
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface RiskSignal {
  level: 'green' | 'yellow' | 'red';
  message: string;
  category: 'Macro' | 'Leverage' | 'On-Chain';
}

export interface OnChainMetric {
  timestamp: number;
  price: number;
  realizedPrice: number;
  exchangeFlow: number;
}

export interface OrderFlow {
  timestamp: number;
  spotCvd: number;
  perpCvd: number;
  funding: number;
}
