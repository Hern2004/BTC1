
import React from 'react';
import { MacroData } from '../types';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface MacroStripProps {
  data: MacroData[];
}

export const MacroStrip: React.FC<MacroStripProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {data.map((item) => (
        <div key={item.symbol} className="glass-card p-3 relative overflow-hidden">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] text-gray-400 font-medium mono uppercase">{item.name}</span>
            <span className={`text-[10px] mono font-bold ${item.change24h >= 0 ? 'text-[#00C853]' : 'text-[#FF3D00]'}`}>
              {item.change24h >= 0 ? '+' : ''}{item.change24h.toFixed(2)}%
            </span>
          </div>
          <div className="text-xl font-bold mono text-white">
            {item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-8 opacity-30 pointer-events-none">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={item.history.map((h, i) => ({ v: h, i }))}>
                <Line 
                  type="monotone" 
                  dataKey="v" 
                  stroke={item.change24h >= 0 ? '#00C853' : '#FF3D00'} 
                  strokeWidth={1} 
                  dot={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
};
