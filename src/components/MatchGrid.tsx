import React from 'react';
import { matches } from '../data/matches';
import { useStore } from '../store/useStore';
import MatchCard from './MatchCard';

const MatchGrid: React.FC = () => {
  const { activeTab } = useStore();

  const filteredMatches = matches.filter((match) => match.tab === activeTab);

  const getTabTitle = () => {
    switch (activeTab) {
      case 1:
        return 'Opening Matches • June 11-17';
      case 2:
        return 'Group Stage Finale • June 18-27';
      case 3:
        return 'Round of 32 • June 28 - July 3';
      case 4:
        return 'Round of 16 • July 4-7';
      case 5:
        return 'Quarter-Finals to Grand Final • July 9-19';
      default:
        return 'Matches';
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-orbitron text-xl font-bold text-white">{getTabTitle()}</h2>
        <span className="text-sm text-gray-400">{filteredMatches.length} matches</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredMatches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
};

export default MatchGrid;
