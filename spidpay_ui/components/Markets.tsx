
import React, { useState } from 'react';
import { PredictionMarket } from '../types';

const mockMarkets: PredictionMarket[] = [
  { id: 'm1', question: 'Will BTC hit $100k before 2025?', volume: '$12.4M', yesProbability: 64, noProbability: 36, category: 'Crypto' },
  { id: 'm2', question: 'Will Gemini exceed ChatGPT users by June 2025?', volume: '$8.1M', yesProbability: 42, noProbability: 58, category: 'AI' },
  { id: 'm3', question: 'Will Mars mission launch successfully in 2026?', volume: '$4.2M', yesProbability: 78, noProbability: 22, category: 'Space' },
];

const Markets: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {mockMarkets.map((market) => (
           <div key={market.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-[#FFB3C7]/10 text-[#FFB3C7] rounded-lg">
                  {market.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">Vol: {market.volume}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-6 leading-tight">{market.question}</h4>
              
              <div className="space-y-3">
                 <div className="flex items-center gap-4">
                    <button className="flex-1 p-3 rounded-xl border border-slate-100 bg-green-50 text-green-700 font-bold hover:bg-green-100 transition-colors flex justify-between items-center">
                       <span>Yes</span>
                       <span className="opacity-60">{market.yesProbability}%</span>
                    </button>
                    <button className="flex-1 p-3 rounded-xl border border-slate-100 bg-red-50 text-red-700 font-bold hover:bg-red-100 transition-colors flex justify-between items-center">
                       <span>No</span>
                       <span className="opacity-60">{market.noProbability}%</span>
                    </button>
                 </div>
                 
                 <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                    <div style={{ width: `${market.yesProbability}%` }} className="bg-green-500 h-full"></div>
                    <div style={{ width: `${market.noProbability}%` }} className="bg-red-500 h-full"></div>
                 </div>
              </div>
           </div>
         ))}
         
         {/* New Market Creation Mock */}
         <div className="bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-400">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m0-0h-6" /></svg>
            </div>
            <div>
               <h4 className="font-bold text-slate-800">Propose Market</h4>
               <p className="text-sm text-slate-400">Let AI create a new prediction pool</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Markets;
