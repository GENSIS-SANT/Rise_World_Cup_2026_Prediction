import React, { useState } from 'react';
import { MapPin, Clock, Zap, Check, Loader2, AlertCircle, Wallet, Coins } from 'lucide-react';
import { Match } from '../data/matches';
import { useStore } from '../store/useStore';

interface MatchCardProps {
  match: Match;
  onDepositClick?: () => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onDepositClick }) => {
  const [teamAScore, setTeamAScore] = useState<string>('');
  const [teamBScore, setTeamBScore] = useState<string>('');
  const [betAmount, setBetAmount] = useState<string>('0.01');
  const [isPlacing, setIsPlacing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string>('');

  const { balance, leverage, addBet, deductBalance, walletAddress } = useStore();

  const getFlagUrl = (code: string): string => {
    const maps: Record<string, string> = { eu: 'eu', un: 'un', 'gb-eng': 'gb-eng', 'gb-sct': 'gb-sct' };
    return `https://flagcdn.com/w80/${maps[code] || code}.png`;
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const hasWallet = !!walletAddress;
  const hasBalance = balance >= parseFloat(betAmount);

  const handlePlaceBet = async () => {
    if (!teamAScore || !teamBScore) {
      setError('Please enter scores for both teams!');
      return;
    }
    setError('');
    setIsPlacing(true);
    
    // Simulate Blockchain delay
    setTimeout(() => {
      setIsPlacing(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="glass-card rounded-2xl border border-white/10 p-5 hover:border-rise-neon/40 transition-all duration-500 group relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-gray-400">
            <MapPin className="w-3.5 h-3.5 text-rise-neon" />
            <span className="text-[10px] font-orbitron tracking-widest uppercase">{match.venue}</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-[10px] font-medium">{formatDate(match.date)} • {match.time}</span>
          </div>
        </div>
        <div className="px-2 py-1 bg-rise-neon/10 border border-rise-neon/20 rounded text-[10px] font-bold text-rise-neon uppercase tracking-tighter">
          {match.category}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex-1 flex flex-col items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-2 bg-rise-neon/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            <img src={getFlagUrl(match.teamACode)} alt={match.teamA} className="relative w-14 h-10 object-cover rounded shadow-lg border border-white/5" />
          </div>
          <span className="text-sm font-orbitron font-bold text-white text-center line-clamp-1">{match.teamA}</span>
          <input
            type="number"
            placeholder="0"
            value={teamAScore}
            onChange={(e) => setTeamAScore(e.target.value)}
            className="w-12 h-12 bg-gray-900 border border-white/10 rounded-xl text-center text-xl font-bold text-rise-neon focus:border-rise-neon/50 outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col items-center">
          <div className="text-2xl font-black text-gray-700 italic">VS</div>
        </div>

        <div className="flex-1 flex flex-col items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-2 bg-rise-purple/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            <img src={getFlagUrl(match.teamBCode)} alt={match.teamB} className="relative w-14 h-10 object-cover rounded shadow-lg border border-white/5" />
          </div>
          <span className="text-sm font-orbitron font-bold text-white text-center line-clamp-1">{match.teamB}</span>
          <input
            type="number"
            placeholder="0"
            value={teamBScore}
            onChange={(e) => setTeamBScore(e.target.value)}
            className="w-12 h-12 bg-gray-900 border border-white/10 rounded-xl text-center text-xl font-bold text-rise-neon focus:border-rise-neon/50 outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-white/5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 space-y-1">
            <label className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-1">
              <Zap className="w-3 h-3 text-rise-neon" /> Bet Amount (RISE)
            </label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="w-full bg-gray-900/50 border border-white/5 rounded-lg px-3 py-2 text-sm font-mono text-white outline-none focus:border-rise-neon/30"
            />
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Potential Payout</p>
            <p className="text-lg font-black text-rise-green">{(parseFloat(betAmount) * leverage).toFixed(2)} RISE</p>
            <p className="text-[10px] text-gray-600">{leverage}x Leverage</p>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-[10px] text-red-400 bg-red-400/5 p-2 rounded border border-red-400/10">
            <AlertCircle className="w-3 h-3" /> {error}
          </div>
        )}

        <button
          onClick={handlePlaceBet}
          disabled={isPlacing || isSuccess || !hasWallet || !hasBalance}
          className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 font-bold ${
            isSuccess ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
            isPlacing ? 'bg-gray-800 text-gray-500 border border-white/5' :
            !hasWallet ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5' :
            !hasBalance ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 cursor-not-allowed' :
            'neon-button hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]'
          }`}
        >
          {isSuccess ? (<><Check className="w-5 h-5" /><span>CONFIRMED!</span></>) : 
           isPlacing ? (<><Loader2 className="w-5 h-5 animate-spin" /><span>PROCESSING...</span></>) : 
           !hasWallet ? (<><Wallet className="w-5 h-5" /><span>CONNECT WALLET</span></>) : 
           !hasBalance ? (<><Coins className="w-5 h-5" /><span>INSUFFICIENT FUNDS</span></>) : 
           (<><Zap className="w-5 h-5" /><span>PLACE BET</span></>)}
        </button>

        {!hasWallet && (
          <p className="text-[10px] text-center text-gray-600 mt-2">Please connect your address to start betting</p>
        )}
        {!hasBalance && hasWallet && onDepositClick && (
          <button onClick={onDepositClick} className="w-full text-[10px] text-rise-neon hover:underline">
            Click here to deposit more RISE
          </button>
        )}
      </div>
    </div>
  );
};

export default MatchCard;
