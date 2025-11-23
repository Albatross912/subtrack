
import React, { useState } from 'react';
import { Wallet, Transaction } from '../types';
import { ShieldIcon, TrendingUpIcon, TrendingDownIcon, PlusIcon, ArrowUpRightIcon, ArrowDownLeftIcon, XIcon, BankIcon, SmartphoneIcon, CheckCircleIcon } from './Icons';

interface WalletViewProps {
  wallet: Wallet;
  onTopUp: (amount: number) => void;
  onWithdraw: (amount: number) => void;
}

const WalletView: React.FC<WalletViewProps> = ({ wallet, onTopUp, onWithdraw }) => {
  const [activeModal, setActiveModal] = useState<'NONE' | 'TOPUP' | 'WITHDRAW'>('NONE');
  const [amount, setAmount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<'INPUT' | 'PROCESSING' | 'SUCCESS'>('INPUT');

  // Reset state when opening/closing modals
  const openModal = (type: 'TOPUP' | 'WITHDRAW') => {
      setActiveModal(type);
      setAmount('');
      setStep('INPUT');
      setProcessing(false);
  };

  const closeModal = () => {
      setActiveModal('NONE');
  };

  const handleSubmit = () => {
      const val = parseFloat(amount);
      if (isNaN(val) || val <= 0) return;
      if (activeModal === 'WITHDRAW' && val > wallet.balance) return;

      setProcessing(true);
      setStep('PROCESSING');

      setTimeout(() => {
          if (activeModal === 'TOPUP') {
              onTopUp(val);
          } else {
              onWithdraw(val);
          }
          setStep('SUCCESS');
          setProcessing(false);
          
          // Auto close after success
          setTimeout(() => {
              closeModal();
          }, 1500);
      }, 1500);
  };

  const totalAssets = wallet.balance + wallet.escrowBalance;

  return (
    <div className="animate-fade-in pb-24 relative">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-6">Wallet</h2>
        
        {/* Main Balance Card */}
        <div className="bg-gradient-to-br from-indigo-900 to-[#09090b] border border-indigo-500/30 rounded-3xl p-6 relative overflow-hidden mb-4 shadow-2xl shadow-indigo-900/20">
            <div className="absolute top-0 right-0 p-6 opacity-10">
                <ShieldIcon />
            </div>
            
            <p className="text-indigo-200 text-sm font-medium mb-1">Available Balance</p>
            <h1 className="text-4xl font-bold text-white mb-2">{wallet.currency}{wallet.balance.toLocaleString()}</h1>
            <p className="text-indigo-300/60 text-xs font-medium mb-6">Total Assets: {wallet.currency}{totalAssets.toLocaleString()}</p>
            
            <div className="flex gap-3">
                <button 
                    onClick={() => openModal('TOPUP')}
                    className="flex-1 bg-white text-indigo-900 font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors active:scale-95"
                >
                    <PlusIcon /> Top Up
                </button>
                <button 
                    onClick={() => openModal('WITHDRAW')}
                    className="flex-1 bg-indigo-950/50 text-white border border-indigo-500/30 font-bold py-3 rounded-xl text-sm hover:bg-indigo-900/50 transition-colors active:scale-95"
                >
                    Withdraw
                </button>
            </div>
        </div>

        {/* Escrow Card */}
        <div className="bg-app-card border border-slate-800 rounded-2xl p-4 flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-yellow-900/20 flex items-center justify-center text-yellow-500 border border-yellow-900/30">
                <ShieldIcon />
            </div>
            <div>
                <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">Held in Escrow</p>
                <p className="text-white font-bold text-lg">{wallet.currency}{wallet.escrowBalance.toLocaleString()}</p>
            </div>
            <div className="ml-auto text-right">
                <p className="text-xs text-slate-500">Auto-released upon<br/>group completion</p>
            </div>
        </div>

        {/* Transactions */}
        <div className="flex justify-between items-end mb-4">
            <h3 className="text-white font-bold">Ledger</h3>
            <button className="text-app-primary text-xs font-medium">View Full History</button>
        </div>
        
        <div className="bg-app-card/30 border border-slate-800/50 rounded-2xl overflow-hidden">
            {wallet.transactions.length === 0 ? (
                <div className="text-center py-8">
                     <p className="text-slate-500 text-sm">No transactions yet</p>
                </div>
            ) : (
                wallet.transactions.map((tx, i) => (
                    <div key={tx.id} className={`flex items-center justify-between p-4 hover:bg-slate-800/30 transition-colors ${i !== wallet.transactions.length - 1 ? 'border-b border-slate-800/50' : ''}`}>
                        <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                                tx.type === 'CREDIT' || tx.type === 'ESCROW_RELEASE'
                                    ? 'bg-green-900/10 text-green-400 border-green-900/20' 
                                    : tx.type === 'DEBIT' 
                                        ? 'bg-red-900/10 text-red-400 border-red-900/20'
                                        : 'bg-yellow-900/10 text-yellow-400 border-yellow-900/20'
                            }`}>
                                {tx.type === 'CREDIT' || tx.type === 'ESCROW_RELEASE' ? <ArrowDownLeftIcon /> : 
                                 tx.type === 'DEBIT' ? <ArrowUpRightIcon /> : <ShieldIcon />}
                            </div>
                            <div>
                                <h4 className="text-white font-medium text-sm">{tx.title}</h4>
                                <p className="text-slate-500 text-[10px] font-mono tracking-wide">{tx.date.toLocaleDateString()} • {tx.status}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className={`font-bold text-sm ${
                                 tx.type === 'CREDIT' || tx.type === 'ESCROW_RELEASE' 
                                 ? 'text-green-500' 
                                 : 'text-white'
                            }`}>
                                {tx.type === 'CREDIT' || tx.type === 'ESCROW_RELEASE' ? '+' : '-'}{tx.currency}{tx.amount}
                            </span>
                            {tx.type === 'ESCROW_HOLD' && (
                                <p className="text-[9px] text-yellow-500 font-medium uppercase">Locked</p>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>

      </div>

      {/* Generic Action Modal (TopUp / Withdraw) */}
      {activeModal !== 'NONE' && (
          <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={closeModal}></div>
            <div className="bg-[#18181b] w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 relative z-10 animate-slide-up border-t sm:border border-slate-800 shadow-2xl">
                
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white">
                        {activeModal === 'TOPUP' ? 'Add Money to Wallet' : 'Withdraw to Bank'}
                    </h3>
                    <button onClick={closeModal} className="text-slate-400 hover:text-white"><XIcon /></button>
                </div>

                {step === 'INPUT' && (
                    <>
                        <div className="mb-6">
                            <label className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-2 block">Enter Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-500">{wallet.currency}</span>
                                <input 
                                    type="number" 
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0"
                                    autoFocus
                                    className="w-full bg-black border border-slate-700 rounded-2xl py-4 pl-10 pr-4 text-3xl font-bold text-white placeholder-slate-700 focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>
                            {activeModal === 'WITHDRAW' && (
                                <div className="flex justify-between mt-2">
                                    <p className="text-slate-500 text-xs">Available: {wallet.currency}{wallet.balance}</p>
                                    <button 
                                        onClick={() => setAmount(wallet.balance.toString())}
                                        className="text-indigo-400 text-xs font-bold hover:text-indigo-300"
                                    >
                                        MAX
                                    </button>
                                </div>
                            )}
                            {activeModal === 'TOPUP' && (
                                <div className="flex gap-2 mt-3">
                                    <button onClick={() => setAmount('500')} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 hover:bg-slate-700 border border-slate-700">+500</button>
                                    <button onClick={() => setAmount('1000')} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 hover:bg-slate-700 border border-slate-700">+1000</button>
                                    <button onClick={() => setAmount('2000')} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 hover:bg-slate-700 border border-slate-700">+2000</button>
                                </div>
                            )}
                        </div>

                        {activeModal === 'WITHDRAW' && (
                            <div className="mb-8">
                                <p className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-3">Transfer To</p>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-indigo-900/20 border border-indigo-500/50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                            <BankIcon />
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-sm">HDFC Bank - 8842</p>
                                            <p className="text-slate-500 text-xs">Primary Account</p>
                                        </div>
                                    </div>
                                    <button className="text-indigo-400 text-xs font-bold">Change</button>
                                </div>
                            </div>
                        )}

                        <button 
                            onClick={handleSubmit}
                            disabled={!amount || parseFloat(amount) <= 0 || (activeModal === 'WITHDRAW' && parseFloat(amount) > wallet.balance)}
                            className="w-full bg-app-primary hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
                        >
                            {activeModal === 'TOPUP' ? 'Add Money' : 'Withdraw Funds'}
                        </button>
                    </>
                )}

                {step === 'PROCESSING' && (
                    <div className="py-12 flex flex-col items-center justify-center">
                        <div className="w-16 h-16 border-4 border-slate-700 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                        <h3 className="text-white font-bold text-lg">Processing...</h3>
                        <p className="text-slate-500 text-sm">Please wait a moment</p>
                    </div>
                )}

                {step === 'SUCCESS' && (
                    <div className="py-12 flex flex-col items-center justify-center animate-scale-in">
                        <CheckCircleIcon />
                        <h3 className="text-white font-bold text-2xl mt-4 mb-2">Success!</h3>
                        <p className="text-slate-500 text-sm">
                            {activeModal === 'TOPUP' ? 'Money added to wallet' : 'Withdrawal initiated'}
                        </p>
                    </div>
                )}
            </div>
          </div>
      )}
    </div>
  );
};

export default WalletView;
