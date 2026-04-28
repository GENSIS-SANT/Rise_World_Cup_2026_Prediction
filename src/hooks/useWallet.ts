import { useCallback, useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { useStore } from '../store/useStore';

// Configuração da RISE Testnet
const RISE_CHAIN_CONFIG = {
  chainId: '0xaa36a7', // 11155931 em hex
  chainName: 'RISE Testnet',
  nativeCurrency: {
    name: 'RISE',
    symbol: 'RISE',
    decimals: 18,
  },
  rpcUrls: ['https://testnet.riselabs.xyz'],
  blockExplorerUrls: ['https://testnet.riselabs.xyz'],
};

export type WalletType = 'metamask' | 'rabby' | 'okx' | 'safepal' | 'coinbase' | null;

export const useWallet = () => {
  const { wallet, setWallet, disconnect } = useStore();
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [detectedWallet, setDetectedWallet] = useState<WalletType>(null);

  // Detectar carteira principal (sem conflitar com outras)
  const detectWallet = useCallback((): WalletType => {
    if (typeof window === 'undefined') return null;
    
    const win = window as any;
    const ethereum = win.ethereum;

    // Prioridade: Rabby > MetaMask > OKX > SafePal > Coinbase
    if (ethereum?.isRabby) return 'rabby';
    if (ethereum?.isMetaMask) return 'metamask';
    if (win.okxwallet?.isOKXWallet || ethereum?.isOkx) return 'okx';
    if (ethereum?.isSafePal) return 'safepal';
    if (ethereum?.isCoinbaseWallet) return 'coinbase';
    
    // Fallback: se tem ethereum mas não identificou, assume MetaMask
    if (ethereum) return 'metamask';
    
    return null;
  }, []);

  const getProvider = useCallback(() => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      return new ethers.BrowserProvider((window as any).ethereum);
    }
    return null;
  }, []);

  const switchToRiseNetwork = useCallback(async () => {
    const ethereum = (window as any).ethereum;
    if (!ethereum) return false;
    
    try {
      await ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: RISE_CHAIN_CONFIG.chainId }],
      });
      return true;
    } catch (switchError: unknown) {
      const error = switchError as { code: number; message?: string };
      
      if (error.code === 4902) {
        try {
          await ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [RISE_CHAIN_CONFIG],
          });
          return true;
        } catch (addError) {
          console.error('❌ Failed to add RISE network:', addError);
          setErrorMessage('Erro ao adicionar RISE Testnet');
          return false;
        }
      }
      
      console.error('❌ Failed to switch network:', error);
      setErrorMessage('Erro ao mudar para RISE Testnet');
      return false;
    }
  }, []);

  const connect = useCallback(async (walletType?: WalletType) => {
    const ethereum = (window as any).ethereum;
    
    if (!ethereum) {
      setErrorMessage('Nenhuma carteira detectada!');
      alert('Instale MetaMask, Rabby, OKX ou outra carteira Web3');
      return;
    }

    setWallet({ isConnecting: true });
    setErrorMessage('');

    try {
      // Solicitar acesso
      const accounts = await ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('Nenhuma conta encontrada');
      }

      const address = accounts[0];
      console.log('✅ Conectado:', address);

      // Mudar para RISE Testnet
      const switched = await switchToRiseNetwork();
      if (!switched) {
        console.warn('⚠️ Não conectado à RISE Testnet');
      }

      // Obter balance e rede
      const provider = getProvider();
      if (!provider) throw new Error('Provedor indisponível');
      
      const balance = await provider.getBalance(address);
      const network = await provider.getNetwork();

      setWallet({
        address,
        balance: ethers.formatEther(balance),
        isConnected: true,
        isConnecting: false,
        chainId: Number(network.chainId),
      });

      setShowWalletModal(false);
      setDetectedWallet(walletType || detectWallet());
      
    } catch (error: unknown) {
      console.error('❌ Erro na conexão:', error);
      
      if (error instanceof Error) {
        if (error.message.includes('user rejected') || (error as any).code === 4001) {
          setErrorMessage('Conexão cancelada');
        } else if (error.message.includes('no account')) {
          setErrorMessage('Crie uma conta na carteira');
        } else {
          setErrorMessage(error.message);
        }
      } else {
        setErrorMessage('Erro desconhecido');
      }
      
      setWallet({ isConnecting: false });
    }
  }, [getProvider, setWallet, switchToRiseNetwork, detectWallet]);

  const updateBalance = useCallback(async () => {
    if (!wallet.address) return;
    const provider = getProvider();
    if (!provider) return;
    
    try {
      const balance = await provider.getBalance(wallet.address);
      setWallet({ balance: ethers.formatEther(balance) });
    } catch (error) {
      console.error('Erro ao atualizar balance:', error);
    }
  }, [wallet.address, getProvider, setWallet]);

  // Listeners
  useEffect(() => {
    const ethereum = (window as any).ethereum;
    if (!ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      console.log('📡 Accounts changed:', accounts);
      if (accounts.length === 0) {
        disconnect();
        setDetectedWallet(null);
      } else {
        setWallet({ address: accounts[0] });
        updateBalance();
      }
    };

    const handleChainChanged = () => {
      console.log('📡 Chain changed');
      window.location.reload();
    };

    // Usar on em vez de addListener para compatibilidade
    ethereum.on?.('accountsChanged', handleAccountsChanged);
    ethereum.on?.('chainChanged', handleChainChanged);

    return () => {
      ethereum.removeListener?.('accountsChanged', handleAccountsChanged);
      ethereum.removeListener?.('chainChanged', handleChainChanged);
    };
  }, [disconnect, setWallet, updateBalance]);

  // Detectar carteira ao montar
  useEffect(() => {
    setDetectedWallet(detectWallet());
  }, [detectWallet]);

  return {
    ...wallet,
    connect,
    disconnect,
    updateBalance,
    getProvider,
    errorMessage,
    showWalletModal,
    setShowWalletModal,
    detectedWallet,
  };
};
