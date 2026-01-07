
import React from 'react';
import { Transaction } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', balance: 11000 },
  { name: 'Tue', balance: 11500 },
  { name: 'Wed', balance: 12100 },
  { name: 'Thu', balance: 11800 },
  { name: 'Fri', balance: 12600 },
  { name: 'Sat', balance: 12450 },
  { name: 'Sun', balance: 12450 },
];

const mockTransactions: Transaction[] = [
  { id: '1', recipient: 'Amazon AI Store', amount: -45.99, date: 'Oct 24, 2023', type: 'send', status: 'completed' },
  { id: '2', recipient: 'Salary Deposit', amount: 4500.00, date: 'Oct 23, 2023', type: 'receive', status: 'completed' },
  { id: '3', recipient: 'Netflix Subscription', amount: -15.99, date: 'Oct 22, 2023', type: 'send', status: 'completed' },
  { id: '4', recipient: 'Sarah Miller', amount: -250.00, date: 'Oct 21, 2023', type: 'send', status: 'completed' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group bg-white p-8 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col justify-between h-48 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1">
           <div>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2 block">Monthly Outflow</span>
              <h3 className="text-3xl font-black text-slate-900">$2,140.50</h3>
           </div>
           <div className="text-[10px] text-rose-500 font-black bg-rose-50 px-3 py-1.5 rounded-full w-fit uppercase tracking-wider">
              +12.4% vs last period
           </div>
        </div>
        <div className="group bg-white p-8 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col justify-between h-48 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1">
           <div>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2 block">System Integrity</span>
              <h3 className="text-3xl font-black text-slate-900">98.4</h3>
           </div>
           <div className="text-[10px] text-emerald-600 font-black bg-emerald-50 px-3 py-1.5 rounded-full w-fit uppercase tracking-wider">
              Stable Protocol
           </div>
        </div>
        <div className="group bg-slate-900 p-8 rounded-[2.5rem] shadow-[0_20px_60px_rgba(11,15,26,0.2)] flex flex-col justify-between h-48 text-white relative overflow-hidden transition-all hover:-translate-y-1">
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB3C7] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
           <div className="flex justify-between items-start relative z-10">
              <span className="text-[10px] opacity-50 font-black uppercase tracking-[0.2em]">Estimated Yield</span>
              <div className="h-8 w-8 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-4 h-4 text-[#FFB3C7]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
              </div>
           </div>
           <h3 className="text-4xl font-black text-white relative z-10">$1,420.12</h3>
           <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest relative z-10">AI-Optimized Simulation</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart Card */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden">
           <div className="flex items-center justify-between mb-10">
              <div>
                <h4 className="text-xl font-black text-slate-900 tracking-tight">Portfolio Activity</h4>
                <p className="text-sm text-slate-400 font-medium">Weekly asset performance overview</p>
              </div>
              <div className="flex gap-2">
                 {['1W', '1M', '1Y'].map(t => (
                   <button key={t} className={`px-4 py-1.5 rounded-xl text-[10px] font-black transition-all ${t === '1W' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-900'}`}>{t}</button>
                 ))}
              </div>
           </div>
           <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFB3C7" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#FFB3C7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <Tooltip 
                    cursor={{ stroke: '#0B0F1A', strokeWidth: 1, strokeDasharray: '4 4' }}
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', padding: '15px' }}
                    labelStyle={{ fontWeight: '900', color: '#0B0F1A', marginBottom: '5px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="balance" 
                    stroke="#FFB3C7" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorBalance)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Transactions Card */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100">
           <div className="flex justify-between items-center mb-10">
              <div>
                <h4 className="text-xl font-black text-slate-900 tracking-tight">Node Activity</h4>
                <p className="text-sm text-slate-400 font-medium">Real-time ledger updates</p>
              </div>
              <button className="text-xs text-[#FFB3C7] font-black uppercase tracking-widest hover:underline decoration-2 underline-offset-4">Full Ledger</button>
           </div>
           <div className="space-y-6">
              {mockTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between group cursor-pointer transition-all">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${tx.amount > 0 ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100' : 'bg-slate-50 text-slate-600 group-hover:bg-slate-100'}`}>
                      {tx.amount > 0 ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                      )}
                    </div>
                    <div>
                      <div className="font-black text-slate-900 text-sm tracking-tight">{tx.recipient}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{tx.date}</div>
                    </div>
                  </div>
                  <div className={`font-black text-sm tracking-tighter ${tx.amount > 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </div>
                </div>
              ))}
           </div>
           <div className="mt-8 pt-8 border-t border-slate-50">
             <div className="flex items-center gap-3 p-4 bg-[#FFB3C7]/5 rounded-2xl border border-[#FFB3C7]/10">
                <div className="w-2 h-2 rounded-full bg-[#FFB3C7]"></div>
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">AI Audit: 0 discrepancies detected</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
