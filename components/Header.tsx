
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#131722]">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-[#F7931A] rounded-full flex items-center justify-center text-black font-bold text-xs">₿</div>
        <div>
          <h1 className="text-sm font-bold tracking-tighter text-white">ALPHARADAR <span className="text-[#F7931A]">CORE</span></h1>
          <p className="text-[10px] text-gray-400 mono -mt-1 tracking-widest uppercase">BTC High-Conviction Decision Engine</p>
        </div>
      </div>
      
      <nav className="flex items-center gap-6 text-[11px] font-medium text-gray-400 uppercase tracking-widest mono">
        <a href="#" className="hover:text-white transition-colors border-b-2 border-[#F7931A] text-white py-4">Dashboard</a>
        <a href="#" className="hover:text-white transition-colors">On-Chain</a>
        <a href="#" className="hover:text-white transition-colors">Macro</a>
        <a href="#" className="hover:text-white transition-colors">Settings</a>
      </nav>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-sm border border-white/10">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] mono text-gray-300">LIVE: 98,421.50</span>
        </div>
      </div>
    </header>
  );
};
