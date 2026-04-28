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

  // ✅ Usa as propriedades CORRETAS do store atualizado
  const { balance, leverage, addBet, deductBalance, walletAddress } = useStore();

  const getFlagUrl = (code: string): string => {
    const maps: Record<string, string> = { 
      eu: 'eu', un: 'un', 'gb-eng': 'gb-eng', 'gb-sct': 'gb-sct' 
    };
    return `https://flagcdn.com/w80/${maps[code] || code}.png`;
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' });
  };

  const getPhaseColor = (): string => {
    const phases: Record<string, string> = {
      group: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
      round32: 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
      round16: 'from-violet-500/20 to-fuchsia-500/20 border-violet-500/30',
      quarter: 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
      semi: 'from-red-500/20 to-rose-500/20 border-red-500/30',
      final: 'from-yellow-500/20 to-amber-500/20 border-yellow-500/50',
    };
    return phases[match.phase] || 'from-gray-500/20 to-gray-600/20 border-gray-500/30';
  };

  const validateInputs = (): boolean => {
    if (!teamAScore || !teamBScore) {
      setError('Digite o placar para ambos os times!');
      return false;
    }
    const scoreA = parseInt(teamAScore);
    const scoreB = parseInt(teamBScore);
    if (isNaN(scoreA) || isNaN(scoreB) || scoreA < 0 || scoreB < 0 || scoreA > 99 || scoreB > 99) {
      setError('Placares devem ser entre 0 e 99!');
      return false;
    }
    const amount = parseFloat(betAmount);
    if (isNaN(amount) || amount <= 0) {
      setError('Valor da aposta deve ser maior que 0!');
      return false;
    }
    if (amount > balance) {
      setError(`Saldo insuficiente! Você tem ${balance.toFixed(4)} RISE`);
      return false;
    }
    return true;
  };

  const handlePlaceBet = async (): Promise<void> => {
    if (!walletAddress) {
      setError('Registre seu endereço da carteira para apostar!');
      return;
    }
    if (!validateInputs()) return;

    setError('');
    setIsPlacing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const scoreA = parseInt(teamAScore);
      const scoreB = parseInt(teamBScore);
      const amount = parseFloat(betAmount);

      console.log('🎯 Aposta registrada:', { matchId: match.id, teamAScore: scoreA, teamBScore: scoreB, leverage, amount, wallet: walletAddress });

      deductBalance(amount);
      addBet({
        matchId: match.id,
        teamAScore: scoreA,
        teamBScore: scoreB,
        leverage,
        amount: betAmount,
        timestamp: Date.now(),
        txHash: `0x${Math.random().toString(16).slice(2, 66)}`,
      });

      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
      setTeamAScore('');
      setTeamBScore('');
      
    } catch (err: unknown) {
      console.error('❌ Erro ao registrar aposta:', err);
      setError('Erro ao processar aposta. Tente novamente.');
    } finally {
      setIsPlacing(false);
    }
  };

  const potentialWin = (parseFloat(betAmount || '0') * leverage).toFixed(4);
  const hasWallet = !!walletAddress;
  const hasBalance = balance > 0;

  return (
    <div className={`glass-card rounded-2xl border bg-gradient-to-br ${getPhaseColor()} transition-all hover:scale-[1.02] hover:border-rise-neon/40`}>
      <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
        <span className="text-xs font-semibold text-rise-neon bg-rise-neon/10 px-2 py-1 rounded-full border border-rise-neon/20">{match.group}</span>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <Clock className="w-3 h-3" />
          <span>{match.time}</span>
          <MapPin className="w-3 h-3" />
          <span className="truncate max-w-[100px]">{match.city}</span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          <div className="flex-1 text-center">
            <img src={getFlagUrl(match.teamACode)} alt={match.teamA} className="w-12 h-10 md:w-16 md:h-12 object-cover rounded-lg mx-auto mb-2 border border-white/10" onError={(e) => { (e.target as HTMLImageElement).src = 'https://flagcdn.com/w80/un.png'; }} />
            <p className="text-xs md:text-sm font-semibold text-gray-300 mb-2 truncate px-1">{match.teamA}</p>
            <input type="number" min="0" max="99" value={teamAScore} onChange={(e) => { setTeamAScore(e.target.value); setError(''); }} placeholder="#" disabled={isPlacing || isSuccess || !hasWallet} className="w-14 h-12 md:w-16 md:h-14 text-center text-xl md:text-2xl font-bold input-cyber rounded-xl disabled:opacity-50 disabled:cursor-not-allowed" />
          </div>
          <div className="text-center px-2">
            <span className="font-orbitron text-lg md:text-2xl font-bold text-rise-neon">VS</span>
            <p className="text-xs text-gray-500 mt-1 hidden md:block">{formatDate(match.date)}</p>
          </div>
          <div className="flex-1 text-center">
            <img src={getFlagUrl(match.teamBCode)} alt={match.teamB} className="w-12 h-10 md:w-16 md:h-12 object-cover rounded-lg mx-auto mb-2 border border-white/10" onError={(e) => { (e.target as HTMLImageElement).src = 'https://flagcdn.com/w80/un.png'; }} />
            <p className="text-xs md:text-sm font-semibold text-gray-300 mb-2 truncate px-1">{match.teamB}</p>
            <input type="number" min="0" max="99" value={teamBScore} onChange={(e) => { setTeamBScore(e.target.value); setError(''); }} placeholder="#" disabled={isPlacing || isSuccess || !hasWallet} className="w-14 h-12 md:w-16 md:h-14 text-center text-xl md:text-2xl font-bold input-cyber rounded-xl disabled:opacity-50 disabled:cursor-not-allowed" />
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <label className="text-xs text-gray-400 flex items-center gap-1"><Zap className="w-3 h-3 text-rise-neon" /> Aposta (RISE)</label>
            <input type="number" step="0.001" min="0.001" value={betAmount} onChange={(e) => { setBetAmount(e.target.value); setError(''); }} disabled={isPlacing || isSuccess || !hasWallet} className="w-full px-3 py-2 input-cyber rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm" placeholder="0.01" />
          </div>
          <div className="text-right bg-rise-dark/30 rounded-lg p-2 min-w-[120px]">
            <p className="text-xs text-gray-400">Ganho Potencial</p>
            <p className="font-orbitron text-base md:text-lg font-bold text-rise-green">{potentialWin} RISE</p>
            <p className="text-[10px] text-gray-500">{leverage}x alavancagem</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between px-3 py-2 bg-rise-dark/40 rounded-lg border border-rise-neon/10">
          <div className="flex items-center gap-2"><Coins className="w-4 h-4 text-rise-neon" /><span className="text-xs text-gray-400">Seu Saldo:</span></div>
          <span className="font-orbitron font-bold text-white">{balance.toFixed(4)} RISE</span>
        </div>

        {error && (<div className="mt-3 p-2 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" /><p className="text-xs text-red-400">{error}</p></div>)}

        <button onClick={handlePlaceBet} disabled={!hasWallet || !hasBalance || isPlacing || isSuccess} className={`w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${isSuccess ? 'bg-rise-green/20 border border-rise-green/50 text-rise-green' : isPlacing ? 'bg-gray-700/50 border border-gray-600 text-gray-400 cursor-wait' : !hasWallet ? 'bg-gray-800/50 border border-gray-700 text-gray-500 cursor-not-allowed' : !hasBalance ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 cursor-not-allowed' : 'neon-button hover:shadow-[0_0_30px_rgba(0,212,255,0.6),0_0_60px_rgba(0,212,255,0.3)]'}`}>
          {isSuccess ? (<><Check className="w-5 h-5" /><span className="font-orbitron">APOSTA CONFIRMADA!</span></>) : isPlacing ? (<><Loader2 className="w-5 h-5 animate-spin" /><span className="font-orbitron">PROCESSANDO...</span></>) : !hasWallet ? (<><Wallet className="w-5 h-5" /><span className="font-orbitron">REGISTRE SUA CARTEIRA</span></>) : !hasBalance ? (<><Coins className="w-5 h-5" /><span className="font-orbitron">DEPOSITE PARA APOSTAR</span></>) : (<><Zap className="w-5 h-5" /><span className="font-orbitron">APOSTAR ({leverage}x)</span></>)}
        </button>

        {!hasWallet && (<p className="text-xs text-center text-gray-500 mt-2">Registre seu endereço para começar a apostar</p>)}
        {!hasBalance && hasWallet && onDepositClick && (<button onClick={onDepositClick} className="w-full mt-2 text-xs text-rise-neon hover:text-white transition-colors flex items-center justify-center gap-1"><Coins className="w-3 h-3" /> Clique aqui para depositar RISE ou USDC</button>)}

        <div className="mt-3 pt-3 border-t border-white/5"><p className="text-[10px] text-gray-500 text-center">Partida #{match.id} • {match.phase === 'group' ? 'Fase de Grupos' : 'Fase Eliminatória'}</p></div>
      </div>
    </div>
  );
};

export default MatchCard;
