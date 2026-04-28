import React from 'react';
import { Calendar, Swords, Trophy, Crown, Star } from 'lucide-react';
import { useStore } from '../store/useStore';
import { tabInfo } from '../data/matches';

const icons = [Calendar, Calendar, Swords, Swords, Trophy];

const TabNavigation: React.FC = () => {
  const { activeTab, setActiveTab } = useStore();

  return (
    <div className="glass-card rounded-2xl p-2 mb-6">
      <div className="flex flex-wrap gap-2">
        {tabInfo.map((tab, index) => {
          const Icon = icons[index];
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[140px] px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-rise-neon/20 to-rise-purple/20 border border-rise-neon/50'
                  : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Icon className={`w-4 h-4 ${isActive ? 'text-rise-neon' : 'text-gray-500'}`} />
                <span className={`font-orbitron text-sm font-semibold ${isActive ? 'text-rise-neon' : 'text-gray-400'}`}>
                  {tab.name}
                </span>
              </div>
              <p className={`text-xs ${isActive ? 'text-gray-300' : 'text-gray-600'}`}>{tab.subtitle}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TabNavigation;
