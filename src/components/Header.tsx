import React from 'react';
import { Trophy, Globe } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo / Título */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-rise-neon to-rise-purple rounded-xl shadow-lg shadow-rise-neon/20">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-orbitron text-lg md:text-xl font-bold text-white">
                RISE World Cup 2026
              </h1>
              <p className="text-xs text-gray-400 hidden sm:block">
                Prediction Market • RISE Testnet
              </p>
            </div>
          </div>

          {/* Badge de Rede */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full">
            <Globe className="w-4 h-4 text-green-400" />
            <span className="text-xs font-medium text-green-400">
              Testnet
            </span>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
