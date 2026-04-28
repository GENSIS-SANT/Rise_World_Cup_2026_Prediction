import React, { useState, useEffect } from 'react';
import { Coins, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS } from '../config/contract';

const DepositPanel: React.FC = () => {
  const [amount, setAmount] = useState('0.01');
  const [walletBalance, setWalletBalance] = useState('0');
  const [contractBalance, setContractBalance] = useState('0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const CHAIN_ID = 11155931;

  useEffect(() => {
    if (window.ethereum) {
      loadBalances();
      window.ethereum.on('accountsChanged', loadBalances);
      window.ethereum.on('chainChanged', () => window.location.reload());
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', loadBalances);
      }
    };
  }, []);

  const getProvider = () => new ethers.BrowserProvider(window.ethereum);

  const loadBalances = async () => {
    try {
      if (!window.ethereum) return;
      const provider = getProvider();
      const accounts = await provider.listAccounts();
      if (!accounts.length) return;

      const addr = accounts[0].address;
      const bal = await provider.getBalance(addr);
      setWalletBalance(ethers.formatEther(bal));

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ['function userBalance(address) view returns (uint256)'],
        provider
      );
      const cBal = await contract.userBalance(addr);
      setContractBalance(ethers.formatEther(cBal));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeposit = async () => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (!window.ethereum) throw new Error('MetaMask not found');
      const provider = getProvider();
      const network = await provider.getNetwork();

      if (Number(network.chainId) !== CHAIN_ID) {
        throw new Error('Please switch to RISE Testnet');
      }

      const signer = await provider.getSigner();
      const tx = await signer.sendTransaction({
        to: CONTRACT_ADDRESS,
        value: ethers.parseEther(amount)
      });

      setSuccess('⏳ Processing transaction...');
      await tx.wait();
      setSuccess(`✅ Deposit of ${amount} RISE successful!`);
      loadBalances();
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto rounded-2xl border border-green-500/30 p-6 bg-slate-900 shadow-2xl space-y-5">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 mb-2">
          <Coins className="w-6 h-6 text-green-500" />
        </div>
        <h2 className="text-xl font-bold text-white">RISE Deposit</h2>
        <p className="text-xs text-gray-400">Add funds to the Smart Contract</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Wallet</p>
          <p className="text-lg font-mono text-white">{Number(walletBalance).toFixed(4)}</p>
        </div>
        <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Contract</p>
          <p className="text-lg font-mono text-green-400">{Number(contractBalance).toFixed(4)}</p>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs text-gray-400">Amount to deposit (RISE)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
        />
        <button
          onClick={handleDeposit}
          disabled={loading}
          className="w-full py-4 bg-green-600 hover:bg-green-500 disabled:bg-slate-700 text-white font-bold rounded-lg flex justify-center items-center gap-2 transition-all"
        >
          {loading ? "Waiting..." : "Confirm Deposit"}
          <Send size={18} />
        </button>
      </div>

      {error && (
        <div className="text-xs p-3 bg-red-500/10 text-red-400 rounded-lg flex gap-2 items-center">
          <AlertCircle size={14}/> {error}
        </div>
      )}

      {success && (
        <div className="text-xs p-3 bg-green-500/10 text-green-400 rounded-lg flex gap-2 items-center">
          <CheckCircle size={14}/> {success}
        </div>
      )}
    </div>
  );
};

export default DepositPanel;
