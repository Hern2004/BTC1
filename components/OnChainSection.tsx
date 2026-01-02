
import React from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { OnChainMetric } from '../types';

interface OnChainSectionProps {
  data: OnChainMetric[];
}

export const OnChainSection: React.FC<OnChainSectionProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="glass-card flex-1 p-4 flex flex-col">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#F7931A] rounded-full"></span>
          Exchange Net Flow Proxy
        </h3>
        <div className="flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="timestamp" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#131722', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} 
                itemStyle={{ color: '#fff' }}
              />
              <Bar 
                dataKey="exchangeFlow" 
                fill={(entry: any) => entry.exchangeFlow > 0 ? '#FF3D00' : '#00C853'} 
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-[10px] text-gray-500 italic">Net flow of BTC to/from tracked exchange wallets</div>
      </div>

      <div className="glass-card flex-1 p-4 flex flex-col">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#F7931A] rounded-full"></span>
          MVRV Valuation Model
        </h3>
        <div className="flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="timestamp" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip 
                 contentStyle={{ backgroundColor: '#131722', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} 
              />
              <Line type="monotone" dataKey="price" stroke="#fff" strokeWidth={1} dot={false} name="Price" />
              <Line type="monotone" dataKey="realizedPrice" stroke="#F7931A" strokeWidth={2} dot={false} name="Realized Price" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between mt-2">
            <div className="text-[10px] mono uppercase text-gray-500">Realized Price: <span className="text-[#F7931A]">$34,210</span></div>
            <div className="text-[10px] mono uppercase text-gray-500">Market Price: <span className="text-white font-bold">$98,421</span></div>
        </div>
      </div>
    </div>
  );
};
