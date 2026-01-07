
import React, { useState } from 'react';
import { analyzeDeal } from '../services/gemini';
import { DealAnalysis } from '../types';

const Marketplace: React.FC = () => {
  const [productInfo, setProductInfo] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [deal, setDeal] = useState<DealAnalysis | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productInfo.trim()) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeDeal(productInfo);
      setDeal(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
         <h3 className="text-xl font-black text-slate-900 mb-2">Deal Intelligence</h3>
         <p className="text-slate-500 mb-6">Paste a product link or description to get AI's take on whether it's a good purchase.</p>
         
         <form onSubmit={handleAnalyze} className="space-y-4">
            <textarea 
               value={productInfo}
               onChange={(e) => setProductInfo(e.target.value)}
               className="w-full h-24 p-4 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-[#FFB3C7] resize-none"
               placeholder="e.g. 'iPhone 15 Pro Max refurbished for $850 on some-site.com' or 'Sony WH-1000XM5 for $299'"
            />
            <button 
              type="submit"
              disabled={isAnalyzing || !productInfo.trim()}
              className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:shadow-lg disabled:opacity-50 transition-all"
            >
              {isAnalyzing ? 'Analyzing Market...' : 'Inspect Deal'}
            </button>
         </form>
      </div>

      {deal && (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4">
           <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-6">
                 <div>
                    <h4 className="text-2xl font-black text-slate-900">{deal.productName}</h4>
                    <div className="flex items-center gap-4 mt-2">
                       <span className="text-slate-400 line-through font-bold">${deal.originalPrice}</span>
                       <span className="text-2xl font-black text-[#FFB3C7]">${deal.currentPrice}</span>
                    </div>
                 </div>
                 
                 <div className="space-y-2">
                    <span className="text-sm font-bold text-slate-400 uppercase">Analysis Summary</span>
                    <p className="text-slate-600 leading-relaxed">{deal.summary}</p>
                 </div>
              </div>
              
              <div className="w-full md:w-64 flex flex-col gap-4">
                 <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase mb-2">Savings Score</span>
                    <div className="relative w-20 h-20 flex items-center justify-center">
                       <svg className="w-full h-full -rotate-90">
                          <circle cx="40" cy="40" r="36" stroke="#E2E8F0" strokeWidth="8" fill="transparent" />
                          <circle cx="40" cy="40" r="36" stroke="#FFB3C7" strokeWidth="8" fill="transparent" 
                            strokeDasharray={`${(deal.savingsScore / 100) * 226} 226`} />
                       </svg>
                       <span className="absolute text-lg font-black text-slate-900">{deal.savingsScore}%</span>
                    </div>
                 </div>
                 
                 <div className={`p-4 rounded-2xl border flex flex-col items-center ${deal.riskFactor > 40 ? 'bg-orange-50 border-orange-100' : 'bg-green-50 border-green-100'}`}>
                    <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Risk Factor</span>
                    <span className={`text-xl font-black ${deal.riskFactor > 40 ? 'text-orange-600' : 'text-green-600'}`}>{deal.riskFactor < 20 ? 'Safe' : deal.riskFactor < 50 ? 'Medium' : 'High'}</span>
                 </div>
              </div>
           </div>
        </div>
      )}
      
      {/* Featured Deals Simulation */}
      <div>
         <h4 className="font-bold text-slate-400 uppercase text-xs mb-4 px-2">Trending Community Insights</h4>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Apple Vision Pro', price: '$2,800', note: 'Likely scam site detected by 12 users', risk: 'high' },
              { name: 'Nvidia RTX 4090', price: '$1,599', note: 'Fair market value, verified retailer', risk: 'low' },
              { name: 'Peloton Bike+', price: '$1,200', note: 'Unusually low, check shipping costs', risk: 'medium' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex flex-col justify-between h-32">
                 <div>
                    <div className="font-bold text-sm text-slate-800">{item.name}</div>
                    <div className="text-xs text-[#FFB3C7] font-black">{item.price}</div>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.risk === 'low' ? 'bg-green-500' : item.risk === 'medium' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                    <span className="text-[10px] text-slate-400 font-medium">{item.note}</span>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default Marketplace;
