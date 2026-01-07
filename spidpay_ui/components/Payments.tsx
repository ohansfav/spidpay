
import React, { useState } from 'react';
import { parsePaymentIntent, analyzeRisk } from '../services/gemini';
import { PaymentIntent, ScamAnalysis } from '../types';

const Payments: React.FC = () => {
  const [mode, setMode] = useState<'ai' | 'manual'>('ai');
  const [aiInput, setAiInput] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [intent, setIntent] = useState<PaymentIntent | null>(null);
  const [risk, setRisk] = useState<ScamAnalysis | null>(null);
  const [step, setStep] = useState<'input' | 'confirm' | 'success'>('input');

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    setIsParsing(true);
    try {
      const parsed = await parsePaymentIntent(aiInput);
      setIntent(parsed);
      
      if (parsed.intentFound) {
        const riskResult = await analyzeRisk(`Send ${parsed.amount} to ${parsed.recipient}`);
        setRisk(riskResult);
        setStep('confirm');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsParsing(false);
    }
  };

  const executeTransfer = () => {
    setStep('success');
    setTimeout(() => {
      setStep('input');
      setAiInput('');
      setIntent(null);
      setRisk(null);
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-[3rem] shadow-[0_20px_80px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden">
        {/* Toggle Header */}
        <div className="flex bg-slate-50 p-2 m-6 rounded-3xl border border-slate-100">
          <button 
            onClick={() => setMode('ai')}
            className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${mode === 'ai' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}
          >
            AI Assisted Intent
          </button>
          <button 
            onClick={() => setMode('manual')}
            className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${mode === 'manual' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Legacy Manual Entry
          </button>
        </div>

        <div className="px-10 pb-10 pt-4">
          {step === 'input' && (
            <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
              {mode === 'ai' ? (
                <form onSubmit={handleAiSubmit}>
                  <div className="mb-6">
                    <label className="block text-[10px] font-black text-slate-400 mb-4 uppercase tracking-[0.2em]">Describe the transaction intent</label>
                    <div className="relative group">
                       <textarea 
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder='e.g. "Send $120 to Marcus for the group dinner on Saturday"'
                        className="w-full h-44 p-8 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100 focus:border-[#FFB3C7] focus:bg-white focus:ring-0 outline-none resize-none transition-all text-xl font-medium placeholder:text-slate-300 shadow-inner"
                      />
                      <div className="absolute bottom-6 right-8 text-[10px] font-black text-slate-300 uppercase tracking-widest pointer-events-none group-focus-within:text-[#FFB3C7]">
                        Natural Language Processor
                      </div>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    disabled={isParsing || !aiInput.trim()}
                    className="w-full py-6 rounded-[2rem] bg-[#FFB3C7] text-slate-900 font-black text-lg uppercase tracking-widest hover:shadow-[0_20px_40px_rgba(255,179,199,0.3)] disabled:opacity-50 transition-all flex items-center justify-center gap-4 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    {isParsing ? (
                      <>
                        <svg className="animate-spin h-6 w-6 border-4 border-slate-900 border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                        Parsing Neural Intent...
                      </>
                    ) : (
                      <>
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                         Execute Analysis
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Recipient Identifier</label>
                        <input type="text" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 font-bold focus:border-slate-900 outline-none transition-all" placeholder="@username" />
                      </div>
                      <div className="space-y-3">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Simulated Amount ($)</label>
                        <input type="number" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 font-bold focus:border-slate-900 outline-none transition-all" placeholder="0.00" />
                      </div>
                   </div>
                   <div className="space-y-3">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contextual Metadata</label>
                      <input type="text" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 font-bold focus:border-slate-900 outline-none transition-all" placeholder="What is this simulation for?" />
                   </div>
                   <button 
                    onClick={() => { setIntent({ recipient: 'Manual Proxy', amount: 10, intentFound: true, rawText: 'manual' }); setStep('confirm'); }}
                    className="w-full py-6 rounded-[2rem] bg-slate-900 text-white font-black text-lg uppercase tracking-widest hover:shadow-2xl transition-all"
                   >
                     Review Simulation
                   </button>
                </div>
              )}
            </div>
          )}

          {step === 'confirm' && intent && (
            <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500">
              <div className="text-center bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                 <div className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mb-4">Calculated Transfer</div>
                 <div className="text-6xl font-black text-slate-900 tracking-tighter mb-4">${intent.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">
                    <span className="text-xs text-slate-400 font-bold uppercase">To</span>
                    <span className="text-sm font-black text-slate-900 uppercase tracking-tight">{intent.recipient}</span>
                 </div>
              </div>

              {risk && (
                <div className={`p-8 rounded-[2rem] border-2 transition-all ${risk.riskLevel === 'low' ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
                   <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full animate-pulse ${risk.riskLevel === 'low' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                        <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">AI Integrity Scan: {100 - risk.score}% Positive</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${risk.riskLevel === 'low' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                        {risk.riskLevel} Risk
                      </span>
                   </div>
                   <p className="text-sm text-slate-700 font-medium mb-5 leading-relaxed">{risk.recommendation}</p>
                   <div className="flex flex-wrap gap-2">
                      {risk.indicators.map((ind, i) => (
                        <span key={i} className="text-[10px] px-3 py-1.5 bg-white/60 backdrop-blur-md border border-slate-200 rounded-xl text-slate-500 font-black uppercase tracking-tighter">
                          {ind}
                        </span>
                      ))}
                   </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                 <button 
                  onClick={() => setStep('input')}
                  className="flex-1 py-5 rounded-2xl border-2 border-slate-100 text-slate-400 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
                 >
                   Re-evaluate
                 </button>
                 <button 
                  onClick={executeTransfer}
                  className="flex-[2] py-5 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-black hover:shadow-2xl transition-all shadow-xl"
                 >
                   Finalize Simulation
                 </button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-16 space-y-8 animate-in zoom-in duration-500">
               <div className="w-28 h-28 bg-emerald-50 text-emerald-500 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-inner border-2 border-emerald-100">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
               </div>
               <div className="space-y-3">
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">Node Synchronized</h3>
                  <p className="text-slate-400 font-medium max-w-sm mx-auto leading-relaxed">The mock intent has been recorded on the SpidPay protocol ledger.</p>
               </div>
               <div className="pt-4">
                  <div className="inline-block p-1 bg-slate-100 rounded-full">
                     <div className="px-4 py-2 bg-white rounded-full shadow-sm text-[10px] font-mono text-slate-500 uppercase tracking-tighter">
                       TX_SID: 9832_X41_SPID
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payments;
