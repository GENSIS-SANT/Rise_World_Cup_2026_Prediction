import React from 'react';
import { matches } from '../data/matches';

const Ticker: React.FC = () => {
  const upcomingMatches = matches.slice(0, 20);

  const getFlagUrl = (code: string) => {
    if (code === 'eu' || code === 'un') {
      return `https://flagcdn.com/w40/eu.png`;
    }
    if (code === 'gb-eng') {
      return `https://flagcdn.com/w40/gb-eng.png`;
    }
    if (code === 'gb-sct') {
      return `https://flagcdn.com/w40/gb-sct.png`;
    }
    return `https://flagcdn.com/w40/${code}.png`;
  };

  return (
    <div className="bg-rise-darker border-y border-rise-neon/10 overflow-hidden">
      <div className="flex animate-ticker">
        {[...upcomingMatches, ...upcomingMatches].map((match, index) => (
          <div
            key={`${match.id}-${index}`}
            className="flex items-center gap-3 px-6 py-2 border-r border-rise-neon/10 whitespace-nowrap"
          >
            <span className="text-xs text-gray-500">{match.date.split('-').slice(1).join('/')}</span>
            <div className="flex items-center gap-2">
              <img
                src={getFlagUrl(match.teamACode)}
                alt={match.teamA}
                className="w-5 h-4 object-cover rounded-sm"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
                }}
              />
              <span className="text-sm text-gray-300">{match.teamA}</span>
            </div>
            <span className="text-rise-neon font-bold">vs</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-300">{match.teamB}</span>
              <img
                src={getFlagUrl(match.teamBCode)}
                alt={match.teamB}
                className="w-5 h-4 object-cover rounded-sm"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
