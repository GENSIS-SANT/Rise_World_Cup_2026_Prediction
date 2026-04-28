import React, { useState, useEffect } from 'react';
import { Coins, Send, AlertCircle, CheckCircle, ExternalLink, Copy, Check, Wallet, RefreshCw } from 'lucide-react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS } from '../config/contract';

const DepositPanel: React.FC = () => {
  const [amount, setAmount] = useState('1');
  const [walletBalance, setWalletBalance] = useState<string>('0');
  const [contractBalance, setContractBalance] = useState<string>('0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Verificar carteira e saldos ao carregar
  useEffect(() => {
    if (window.ethereum) {
      loadBalances();
    }
  }, []);

  const loadBalances = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.listAccounts();
      if (accounts.length > 0) {
        const addr = accounts[0].address;
        
        // Saldo na carteira
        const bal = await provider.getBalance(addr);
        setWalletBalance(ethers.formatEther(bal));

        // Saldo no contrato
        const abi = ["function userBalance(address) view returns (uint256)"];
        const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, provider);
        const contractBal = await contract.userBalance(addr);
        setContractBalance(ethers.formatEther(contractBal));
      }
    } catch (err) {
      console.error('Erro ao carregar saldos:', err);
    }
  };

  const handleDeposit = async () => {
    if (!window.ethereum) {
      setError('❌ MetaMask não encontrado. Instale para continuar.');
      return;
    }

    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) {
      setError('❌ Digite um valor válido.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      // Verificar rede
      const network = await provider.getNetwork();
      if (network.chainId !== 11155931n) {
        throw new Error('🔄 Mude para a RISE Testnet no MetaMask!');
      }

      // Verificar saldo
      const currentBal = await provider.getBalance(address);
      if (currentBal < ethers.parseEther(amount)) {
        throw new Error(`❌ Saldo insuficiente. Você tem ${parseFloat(ethers.formatEther(currentBal)).toFixed(4)} RISE.`);
      }

      // Enviar para o contrato
      const abi = ["function deposit() payable"];
      const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);

      console.log(`📤 Enviando ${amount} RISE para ${CONTRACT_ADDRESS}...`);

      const tx = await contract.deposit({
        value: ethers.parseEther(amount),
        gasLimit: 300000 // ✅ Fixo para evitar cancelamento por estimativa
      });

      setSuccess('⏳ Transação enviada. Aguarde a confirmação...');
      await tx.wait();

      setSuccess(`✅ ${amount} RISE depositados com sucesso!`);
      setAmount('1');
      
      // Atualizar saldos
      await loadBalances();
      setTimeout(() => setSuccess(''), 5000);

    } catch (err: any) {
      console.error('❌ Erro:', err);
      if (err.code === 4001 || err.message?.includes('rejected') || err.message?.includes('cancel')) {
        setError('❌ Transação cancelada no MetaMask. Confirme na próxima vez.');
      } else if (err.message?.includes('insufficient funds')) {
        setError('❌ Saldo insuficiente para cobrir valor + taxa de gás.');
      } else {
        setError('❌ ' + (err.reason || err.message || 'Erro desconhecido.'));
      }
    } finally {
      setLoading(false);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setSuccess('📋 Endereço copiado!');
    setTimeout(() => setSuccess(''), 2000);
  };

  return (
    <div className="glass-card rounded-2xl border border-green-500/30 p-6 bg-gradient-to-br from-green-900/20 to-emerald-900/20 shadow-xl space-y-5">
      
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 mb-3">
          <Coins className="w-7 h-7 text-white" />
        </div>
        <h2 className="font-orbitron text-xl font-bold text-white">Área de Depósito</h2>
        <p className="text-sm text-green-400">Envie RISE para o contrato</p>
      </div>

      {/* Saldos */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800/50 rounded-lg p-3 text-center border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">Na Carteira</p>
          <p className="text-lg font-bold text-white font-mono">{parseFloat(walletBalance).toFixed(4)}</p>
          <p className="text-xs text-green-400">RISE</p>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3 text-center border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">No Contrato</p>
          <p className="text-lg font-bold text-white font-mono">{parseFloat(contractBalance).toFixed(4)}</p>
          <p className="text-xs text-green-400">RISE</p>
        </div>
      </div>

      {/* Input e Botão */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Quantidade de RISE</label>
          <input
            type="number"
            step="0.1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-green-500 focus:outline-none"
          />
        </div>

        <button
          onClick={handleDeposit}
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:opacity-50 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
          <span>{loading ? 'Processando...' : 'Depositar RISE'}</span>
        </button>
      </div>

      {/* Mensagens */}
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}
      {success && (
        <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-green-400">{success}</p>
        </div>
      )}

      {/* Contrato */}
      <div className="pt-3 border-t border-gray-700">
        <p className="text-xs text-gray-500 mb-2">Endereço do Contrato:</p>
        <div className="flex items-center gap-2 bg-gray-900 p-2 rounded border border-gray-700">
          <code className="text-xs text-gray-400 truncate flex-1">{CONTRACT_ADDRESS}</code>
          <button onClick={copyAddress} className="text-green-400 hover:text-white transition-colors">
            <Copy className="w-4 h-4" />
          </button>
        </div>
        <a 
          href={`https://testnet.riselabs.xyz/address/${CONTRACT_ADDRESS}`} 
          target="_blank" 
          rel="noreferrer" 
          className="text-xs text-blue-400 hover:underline flex items-center gap-1 mt-2 justify-center"
        >
          <ExternalLink className="w-3 h-3" /> Ver transações no Explorer
        </a>
      </div>

      {/* Dica */}
      <div className="text-xs text-gray-500 text-center bg-gray-800/30 p-2 rounded">
        💡 Se o MetaMask cancelar, verifique se está na <strong>RISE Testnet</strong> e tente novamente.
      </div>
    </div>
  );
};

export default DepositPanel;
