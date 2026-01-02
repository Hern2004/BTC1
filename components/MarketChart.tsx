
import React, { useEffect, useRef } from 'react';
import { Candle } from '../types';

interface MarketChartProps {
  data: Candle[];
}

export const MarketChart: React.FC<MarketChartProps> = ({ data }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  // In a real local app, we'd use lightweight-charts from npm.
  // For this environment, we'll simulate the high-quality look with SVG or simple rendering
  // Since we want Glassnode quality, let's use a nice custom SVG render for the K-line.

  const maxVal = Math.max(...data.map(d => d.high));
  const minVal = Math.min(...data.map(d => d.low));
  const range = maxVal - minVal;

  const width = 1000;
  const height = 500;
  const padding = 20;

  const getY = (price: number) => {
    return height - padding - ((price - minVal) / range) * (height - 2 * padding);
  };

  const getX = (index: number) => {
    return padding + (index / (data.length - 1)) * (width - 2 * padding);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-4">
           <span className="text-lg font-bold mono text-white">BTC/USDT <span className="text-sm font-normal text-gray-500">Binance Perpetuals</span></span>
           <div className="flex items-center gap-2">
             <span className="px-2 py-0.5 bg-white/10 rounded text-[10px] mono text-white">1H</span>
             <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] mono text-gray-500">4H</span>
             <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] mono text-gray-500">1D</span>
           </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-gray-500 mono uppercase">Open Interest</span>
            <span className="text-xs font-bold mono text-[#F7931A]">12.42B</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-gray-500 mono uppercase">Long/Short Ratio</span>
            <span className="text-xs font-bold mono text-[#00C853]">1.24</span>
          </div>
        </div>
      </div>

      <div className="relative flex-grow bg-[#0b0e14] border border-white/5 rounded overflow-hidden">
        {/* Simplified professional candle visualization */}
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
           {/* Grid Lines */}
           {[0, 0.25, 0.5, 0.75, 1].map(r => (
             <line key={r} x1="0" y1={height * r} x2={width} y2={height * r} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
           ))}
           
           {/* Price Candles */}
           {data.map((d, i) => {
             const isGreen = d.close >= d.open;
             const color = isGreen ? '#00C853' : '#FF3D00';
             const x = getX(i);
             const bodyTop = getY(Math.max(d.open, d.close));
             const bodyBottom = getY(Math.min(d.open, d.close));
             const wickTop = getY(d.high);
             const wickBottom = getY(d.low);
             const candleWidth = (width / data.length) * 0.7;

             return (
               <g key={i}>
                 <line x1={x} y1={wickTop} x2={x} y2={wickBottom} stroke={color} strokeWidth="1" />
                 <rect 
                   x={x - candleWidth/2} 
                   y={bodyTop} 
                   width={candleWidth} 
                   height={Math.max(1, bodyBottom - bodyTop)} 
                   fill={color} 
                   opacity={isGreen ? 0.3 : 0.8}
                   stroke={color}
                   strokeWidth="1"
                 />
               </g>
             );
           })}

           {/* High Volume Node Highlight */}
           <rect x="0" y={getY(98000)} width={width} height="40" fill="rgba(247, 147, 26, 0.05)" />
           <text x="10" y={getY(98000) + 25} fill="rgba(247, 147, 26, 0.3)" fontSize="10" className="mono uppercase">Primary Supply Zone (VWAP)</text>
        </svg>

        {/* Crosshair Mock */}
        <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-white/20 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 left-2/3 border-l border-dashed border-white/20 pointer-events-none"></div>
        
        {/* Floating Price Label */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#F7931A] text-black px-2 py-1 text-[10px] font-bold mono">
          98,421.50
        </div>
      </div>
    </div>
  );
};
