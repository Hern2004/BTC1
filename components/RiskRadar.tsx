
import React from 'react';
import { MacroData, OrderFlow, RiskSignal } from '../types';

interface RiskRadarProps {
  macro: MacroData[];
  orderFlow: OrderFlow[];
}

export const RiskRadar: React.FC<RiskRadarProps> = ({ macro, orderFlow }) => {
  const latestFunding = orderFlow[orderFlow.length - 1]?.funding || 0;
  const dxyValue = macro.find(m => m.symbol === 'DXY')?.value || 0;
  
  const signals: RiskSignal[] = [
    {
      category: 'Macro',
      level: dxyValue > 105 ? 'red' : dxyValue > 103 ? 'yellow' : 'green',
      message: dxyValue > 105 ? 'High DXY - Risk Off Dominant' : 'DXY Neutral'
    },
    {
      category: 'Leverage',
      level: latestFunding > 0.015 ? 'red' : latestFunding > 0.01 ? 'yellow' : 'green',
      message: latestFunding > 0.01 ? 'Over-leveraged Longs' : 'Healthy Leverage'
    },
    {
      category: 'On-Chain',
      level: 'green',
      message: 'Exchange Outflows Increasing'
    }
  ];

  const overallRisk = signals.some(s => s.level === 'red') ? 'WAIT' : signals.some(s => s.level === 'yellow') ? 'CAUTION' : 'TRADING ALLOWED';
  const colorClass = overallRisk === 'WAIT' ? 'text-[#FF3D00]' : overallRisk === 'CAUTION' ? 'text-yellow-500' : 'text-[#00C853]';
  const bgClass = overallRisk === 'WAIT' ? 'bg-[#FF3D00]/10 border-[#FF3D00]/20' : overallRisk === 'CAUTION' ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-[#00C853]/10 border-[#00C853]/20';

  return (
    <div className="fixed bottom-10 right-10 z-50 flex flex-col items-end gap-3">
      <div className={`p-4 glass-card border-2 ${bgClass} shadow-2xl min-w-[280px]`}>
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] text-gray-400 mono font-bold uppercase tracking-widest">Decision Status</span>
          <div className={`w-3 h-3 rounded-full animate-pulse ${overallRisk === 'WAIT' ? 'bg-red-500' : 'bg-green-500'}`}></div>
        </div>
        
        <div className={`text-2xl font-black mono mb-6 ${colorClass} tracking-tighter`}>
          {overallRisk}
        </div>

        <div className="space-y-3">
          {signals.map((s, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <span className="text-[10px] text-gray-500 mono uppercase">{s.category}</span>
              <div className="flex-1 h-[1px] bg-white/5"></div>
              <span className={`text-[10px] mono font-bold ${s.level === 'red' ? 'text-[#FF3D00]' : s.level === 'yellow' ? 'text-yellow-500' : 'text-[#00C853]'}`}>
                {s.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
