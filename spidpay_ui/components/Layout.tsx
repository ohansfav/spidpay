
import React, { useState } from 'react';
import { Logo, Icons, COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard },
    { id: 'payments', label: 'Payments', icon: Icons.Payments },
    { id: 'markets', label: 'Markets', icon: Icons.Markets },
    { id: 'marketplace', label: 'Marketplace', icon: Icons.Marketplace },
    { id: 'advisor', label: 'AI Advisor', icon: Icons.AI },
  ];

  return (
    <div className="min-h-screen flex bg-[#F7F8FA] selection:bg-[#FFB3C7] selection:text-slate-900">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-[#0B0F1A] text-white p-8 sticky top-0 h-screen border-r border-white/5">
        <div className="flex items-center gap-4 mb-12 group cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="transition-transform duration-500 group-hover:rotate-45">
            <Logo size={40} />
          </div>
          <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">SpidPay</span>
        </div>

        <nav className="flex-1 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? 'bg-gradient-to-br from-white/10 to-transparent text-[#FFB3C7] shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/5' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`transition-colors duration-300 ${activeTab === item.id ? 'text-[#FFB3C7]' : 'group-hover:text-white'}`}>
                <item.icon />
              </span>
              <span className="font-semibold text-sm tracking-wide">{item.label}</span>
              {activeTab === item.id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#FFB3C7] shadow-[0_0_8px_#FFB3C7]"></div>}
            </button>
          ))}
        </nav>

        <div className="mt-auto group">
          <div className="p-5 bg-white/5 rounded-3xl border border-white/10 transition-all duration-300 group-hover:bg-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FFB3C7] to-[#ff9cb8] p-0.5">
                <div className="w-full h-full rounded-full bg-[#0B0F1A] flex items-center justify-center font-bold text-xs text-[#FFB3C7]">AT</div>
              </div>
              <div>
                <div className="font-bold text-sm">Alex Thompson</div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Premium Beta</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-[10px] text-green-400 font-black uppercase tracking-tighter">● Node Active</span>
              <button className="text-[10px] text-gray-500 hover:text-[#FFB3C7] transition-colors font-bold uppercase">Settings</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#0B0F1A]/95 backdrop-blur-md text-white p-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <Logo size={28} />
          <span className="font-black text-lg tracking-tight">SpidPay</span>
        </div>
        <button 
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="p-2 bg-white/5 rounded-xl border border-white/10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 z-[60] bg-[#0B0F1A]/80 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        >
          <div 
            className="w-72 h-full bg-[#0B0F1A] p-8 shadow-2xl animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
             <div className="flex items-center gap-4 mb-12">
               <Logo size={36} />
               <span className="text-xl font-black">SpidPay</span>
             </div>
             <nav className="space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl ${
                      activeTab === item.id ? 'bg-white/10 text-[#FFB3C7] border border-white/5' : 'text-gray-500'
                    }`}
                  >
                    <item.icon />
                    <span className="font-bold">{item.label}</span>
                  </button>
                ))}
             </nav>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 md:p-12 p-6 pt-24 md:pt-12 max-w-[1600px] mx-auto w-full">
        <header className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight capitalize">{activeTab}</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFB3C7] animate-pulse"></span>
              <p className="text-slate-400 text-sm font-medium tracking-wide">Web4 AI-Native Operating System Simulator</p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-white p-3 rounded-[2rem] shadow-sm border border-slate-200/50">
             <div className="flex flex-col items-end px-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Liquid Balance</span>
                <span className="text-2xl font-black text-slate-900 tracking-tight">$12,450.80</span>
             </div>
             <button className="h-12 w-12 bg-slate-900 rounded-[1.2rem] flex items-center justify-center group transition-all hover:bg-[#FFB3C7]">
                <svg className="w-5 h-5 text-white group-hover:text-slate-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m0-0h-6" /></svg>
             </button>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          {children}
        </div>

        {/* Disclaimer Footer */}
        <footer className="mt-20 pt-10 border-t border-slate-200 text-center pb-12">
          <div className="flex items-center justify-center gap-4 mb-4 opacity-20 grayscale">
            <Logo size={24} color="#0B0F1A" />
            <span className="font-bold text-slate-900">SpidPay Protocol</span>
          </div>
          <p className="text-xs text-slate-400 max-w-xl mx-auto font-medium leading-relaxed">
            SpidPay is an experimental Web4 fintech prototype. All data is synthetic. 
            AI outputs are for demonstration of intent-based architectures and do not represent actual financial standing.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Layout;
