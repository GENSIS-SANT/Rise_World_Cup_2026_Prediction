import React from 'react';
import { X, Wallet as WalletIcon } from 'lucide-react';
import { useWallet, WalletType } from '../hooks/useWallet';

const WalletModal: React.FC = () => {
  const { showWalletModal, setShowWalletModal, availableWallets, connect, errorMessage } = useWallet();

  if (!showWalletModal) return null;

  const getWalletIcon = (type: WalletType) => {
    const wallet = availableWallets.find(w => w.type === type);
    return wallet?.icon || '';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md glass-card rounded-2xl border border-rise-neon/30 p-6">
        <button
          onClick={() => setShowWalletModal(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <WalletIcon className="w-12 h-12 text-rise-neon mx-auto mb-3" />
          <h2 className="font-orbitron text-2xl font-bold text-white mb-2">
            Conectar Carteira
          </h2>
          <p className="text-sm text-gray-400">
            Selecione uma carteira para continuar
          </p>
        </div>

        <div className="space-y-3">
          {availableWallets.length === 0 ? (
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-center">
              <p className="text-sm text-yellow-400 mb-2">
                ⚠️ Nenhuma carteira detectada
              </p>
              <p className="text-xs text-gray-400">
                Instale MetaMask, Rabby, OKX ou outra carteira compatível
              </p>
            </div>
          ) : (
            availableWallets.map((wallet) => (
              <button
                key={wallet.type}
                onClick={() => connect(wallet.type)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-rise-neon/20 hover:border-rise-neon/50 hover:bg-rise-neon/5 transition-all group"
              >
                {wallet.icon ? (
                  <img
                    src={wallet.icon}
                    alt={wallet.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-rise-neon/20 rounded-lg flex items-center justify-center">
                    <WalletIcon className="w-5 h-5 text-rise-neon" />
                  </div>
                )}
                <div className="flex-1 text-left">
                  <p className="font-semibold text-white group-hover:text-rise-neon transition-colors">
                    {wallet.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {wallet.detected ? 'Detectada' : 'Não instalada'}
                  </p>
                </div>
                <div className="w-2 h-2 bg-rise-green rounded-full" />
              </button>
            ))
          )}
        </div>

        {errorMessage && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-xs text-red-400 text-center">{errorMessage}</p>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-xs text-gray-500 text-center">
            Ao conectar, você concorda com os Termos de Uso
          </p>
        </div>
      </div>
    </div>
  );
};

export default WalletModal;
