
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ReferenceLine } from 'recharts';
import { OrderFlow } from '../types';

interface OrderFlowSectionProps {
  data: OrderFlow[];
}

export const OrderFlowSection: React.FC<OrderFlowSectionProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="glass-card flex-1 p-4 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#F7931A] rounded-full"></span>
            Cumulative Volume Delta (CVD)
          </h3>
          <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-[#00C853] border border-[#00C853]/20 rounded mono uppercase">Bullish Divergence</span>
        </div>
        <div className="flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSpot" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00C853" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPerp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F7931A" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#F7931A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="timestamp" hide />
              <YAxis hide domain={['auto', 'auto']} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#131722', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} 
              />
              <Area type="monotone" dataKey="spotCvd" stroke="#00C853" fillOpacity={1} fill="url(#colorSpot)" name="Spot CVD" />
              <Area type="monotone" dataKey="perpCvd" stroke="#F7931A" fillOpacity={1} fill="url(#colorPerp)" name="Perp CVD" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card flex-1 p-4 flex flex-col">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#F7931A] rounded-full"></span>
          Predicted Funding Rate
        </h3>
        <div className="flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="timestamp" hide />
              <YAxis hide />
              <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" />
              <Tooltip 
                 contentStyle={{ backgroundColor: '#131722', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} 
              />
              <Bar 
                dataKey="funding" 
                fill={(entry: any) => entry.funding > 0.01 ? '#FF3D00' : '#00C853'} 
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between items-center mt-2">
           <div className="text-[10px] text-gray-500 mono uppercase">Neutral Threshold: <span className="text-white">0.01%</span></div>
           <div className="text-[10px] text-gray-500 mono uppercase">Current: <span className="text-[#00C853]">0.008%</span></div>
        </div>
      </div>
    </div>
  );
};
