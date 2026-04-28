import React from 'react';
import Background from './components/Background';
import Header from './components/Header';
import Ticker from './components/Ticker';
import DepositPanel from './components/DepositPanel';
import TabNavigation from './components/TabNavigation';
import MatchGrid from './components/MatchGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative z-10 min-h-screen bg-gray-950 text-white">
      <Background />
      <Header />
      <Ticker />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          
          {/* 🔒 Sidebar Fixa - DepositPanel sempre visível */}
          <aside className="lg:col-span-1 lg:sticky lg:top-24 h-fit z-10">
            <DepositPanel />
          </aside>

          {/* 🎯 Área Principal - Partidas da Copa */}
          <div className="lg:col-span-3">
            <TabNavigation />
            <MatchGrid />
          </div>
          
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
