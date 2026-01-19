
import React, { useState } from 'react';
import { BusinessPlan } from './components/BusinessPlan';
import { PitchDeck } from './components/PitchDeck';
import { FinancialChart } from './components/FinancialChart';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'plan' | 'deck' | 'financials'>('plan');

  return (
    <div className="min-h-screen bg-[#fcfdfe] pb-20">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 glass-morphism border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200">
            S
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 leading-none">Skyvibe</h1>
            <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mt-1">Technologies</p>
          </div>
        </div>

        <nav className="hidden md:flex bg-slate-100 p-1 rounded-2xl">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'plan' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Business Plan
          </button>
          <button 
            onClick={() => setActiveTab('deck')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'deck' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Pitch Deck
          </button>
          <button 
            onClick={() => setActiveTab('financials')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'financials' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Financials
          </button>
        </nav>

        <div className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-2xl shadow-sm">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-slate-900">M. Zain ul Abadeen</p>
            <p className="text-[10px] text-blue-600 font-bold">CEO & Founder</p>
          </div>
          <img 
            src="https://picsum.photos/seed/zain/100/100" 
            alt="CEO Profile" 
            className="w-10 h-10 rounded-full object-cover border-2 border-blue-50"
          />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
            {activeTab === 'plan' && "Blueprint for Global Scaling"}
            {activeTab === 'deck' && "The Pitch Narrative"}
            {activeTab === 'financials' && "Revenue & Growth Projections"}
          </h2>
          <p className="text-slate-500 max-w-2xl text-lg font-medium">
            {activeTab === 'plan' && "Comprehensive strategy for Skyvibe's market entry and long-term dominance."}
            {activeTab === 'deck' && "High-impact visual communication of our unique value proposition."}
            {activeTab === 'financials' && "Data-driven outlook on profitability and market capture."}
          </p>
        </div>

        {activeTab === 'plan' && <BusinessPlan />}
        {activeTab === 'deck' && <PitchDeck />}
        {activeTab === 'financials' && <FinancialChart />}
      </main>

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 glass-morphism rounded-3xl p-2 flex justify-around shadow-2xl border border-white/40">
        <button onClick={() => setActiveTab('plan')} className={`p-3 rounded-2xl ${activeTab === 'plan' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </button>
        <button onClick={() => setActiveTab('deck')} className={`p-3 rounded-2xl ${activeTab === 'deck' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>
        </button>
        <button onClick={() => setActiveTab('financials')} className={`p-3 rounded-2xl ${activeTab === 'financials' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
