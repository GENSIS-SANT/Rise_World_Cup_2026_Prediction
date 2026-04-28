import { create } from 'zustand';

interface Bet {
  matchId: number;
  teamAScore: number;
  teamBScore: number;
  leverage: number;
  amount: string;
  timestamp: number;
  txHash?: string;
}

interface Deposit {
  id: string;
  walletAddress: string;
  token: 'RISE' | 'USDC';
  amount: string;
  txHash: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: number;
  confirmedAt?: number;
}

interface WalletState {
  address: string | null;
  balance: string;
  isConnected: boolean;
  isConnecting: boolean;
  chainId: number | null;
}

interface AppState {
  // Sistema de depósito manual
  balance: number;
  walletAddress: string | null;
  deposits: Deposit[];
  
  // Wallet Web3
  wallet: WalletState;
  
  // Apostas
  activeBets: Bet[];
  leverage: number;
  activeTab: number;
  
  // Actions
  setBalance: (balance: number) => void;
  setWalletAddress: (address: string | null) => void;
  addDeposit: (deposit: Deposit) => void;
  approveDeposit: (txHash: string) => void;
  setWallet: (wallet: Partial<WalletState>) => void;
  setLeverage: (leverage: number) => void;
  setActiveTab: (tab: number) => void;
  addBet: (bet: Bet) => void;
  deductBalance: (amount: number) => void;
  clearBets: () => void;
  disconnect: () => void;
}

export const useStore = create<AppState>((set) => ({
  balance: 0,
  walletAddress: null,
  deposits: [],
  
  wallet: {
    address: null,
    balance: '0',
    isConnected: false,
    isConnecting: false,
    chainId: null,
  },
  
  activeBets: [],
  leverage: 1,
  activeTab: 1,
  
  setBalance: (balance) => set({ balance }),
  setWalletAddress: (walletAddress) => set({ walletAddress }),
  
  addDeposit: (deposit) =>
    set((state) => ({
      deposits: [...state.deposits, deposit],
    })),
  
  approveDeposit: (txHash) =>
    set((state) => {
      const deposit = state.deposits.find(d => d.txHash === txHash);
      if (deposit && deposit.status === 'pending') {
        const newBalance = state.balance + parseFloat(deposit.amount);
        return {
          balance: newBalance,
          deposits: state.deposits.map(d =>
            d.txHash === txHash
              ? { ...d, status: 'approved', confirmedAt: Date.now() }
              : d
          ),
        };
      }
      return state;
    }),
  
  setWallet: (walletUpdate) =>
    set((state) => ({
      wallet: { ...state.wallet, ...walletUpdate },
    })),
  
  setLeverage: (leverage) => set({ leverage }),
  setActiveTab: (activeTab) => set({ activeTab }),
  
  addBet: (bet) =>
    set((state) => ({
      activeBets: [...state.activeBets, bet],
    })),
  
  deductBalance: (amount) =>
    set((state) => ({
      balance: Math.max(0, state.balance - amount),
    })),
  
  clearBets: () => set({ activeBets: [] }),
  
  disconnect: () =>
    set({
      wallet: {
        address: null,
        balance: '0',
        isConnected: false,
        isConnecting: false,
        chainId: null,
      },
    }),
}));
