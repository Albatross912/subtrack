
import React, { useState } from 'react';
import { XIcon, CheckCircleIcon, XCircleIcon, LockIcon, SmartphoneIcon, CreditCardIcon } from './Icons';
import Button from './Button';

interface PaymentModalProps {
  amount: number;
  currency: string;
  recipientName: string;
  onSuccess: () => void;
  onClose: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ amount, currency, recipientName, onSuccess, onClose }) => {
  const [step, setStep] = useState<'SELECT' | 'PROCESSING' | 'SUCCESS' | 'FAILED'>('SELECT');
  const [method, setMethod] = useState<'UPI' | 'CARD'>('UPI');

  const handlePay = () => {
    setStep('PROCESSING');
    // Simulate payment
    setTimeout(() => {
      if (Math.random() > 0.05) { // 95% Success
        setStep('SUCCESS');
        setTimeout(() => {
            onSuccess();
        }, 1800);
      } else {
        setStep('FAILED');
      }
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* High Blur Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xl transition-opacity duration-500" onClick={onClose}></div>
      
      <div className="bg-[#121212] w-full max-w-md rounded-t-3xl sm:rounded-3xl p-8 relative z-10 animate-slide-up border-t border-white/10 shadow-2xl">
        
        {(step === 'SELECT' || step === 'FAILED') && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <XIcon />
          </button>
        )}

        {step === 'SELECT' && (
          <>
            <div className="text-center mb-10 animate-fade-in">
                <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
                     <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Secure Checkout</p>
                </div>
                <h2 className="text-5xl font-bold text-white tracking-tighter mb-2">{currency}{amount}</h2>
                <p className="text-slate-500 text-sm font-medium">Payable to {recipientName}</p>
            </div>

            <div className="space-y-3 mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <button 
                    onClick={() => setMethod('UPI')}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 group ${
                        method === 'UPI' 
                        ? 'bg-app-primary/10 border-app-primary shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]' 
                        : 'bg-app-surface border-transparent hover:bg-slate-800'
                    }`}
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${method === 'UPI' ? 'bg-app-primary text-white' : 'bg-black text-slate-400'}`}>
                            <SmartphoneIcon />
                        </div>
                        <div className="text-left">
                            <p className={`font-bold transition-colors ${method === 'UPI' ? 'text-white' : 'text-slate-300'}`}>UPI Apps</p>
                            <p className="text-slate-500 text-xs">GPay, PhonePe, Paytm</p>
                        </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center transition-all ${method === 'UPI' ? 'border-app-primary' : 'border-slate-600'}`}>
                        {method === 'UPI' && <div className="w-2.5 h-2.5 rounded-full bg-app-primary animate-pop"></div>}
                    </div>
                </button>

                <button 
                    onClick={() => setMethod('CARD')}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 group ${
                        method === 'CARD' 
                        ? 'bg-app-primary/10 border-app-primary shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]' 
                        : 'bg-app-surface border-transparent hover:bg-slate-800'
                    }`}
                >
                    <div className="flex items-center gap-4">
                         <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${method === 'CARD' ? 'bg-app-primary text-white' : 'bg-black text-slate-400'}`}>
                            <CreditCardIcon />
                        </div>
                        <div className="text-left">
                            <p className={`font-bold transition-colors ${method === 'CARD' ? 'text-white' : 'text-slate-300'}`}>Card</p>
                            <p className="text-slate-500 text-xs">Visa, Mastercard</p>
                        </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center transition-all ${method === 'CARD' ? 'border-app-primary' : 'border-slate-600'}`}>
                        {method === 'CARD' && <div className="w-2.5 h-2.5 rounded-full bg-app-primary animate-pop"></div>}
                    </div>
                </button>
            </div>

            <div className="flex items-center justify-center gap-2 mb-6 opacity-60">
                <LockIcon />
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Encrypted End-to-End</span>
            </div>

            <Button 
                onClick={handlePay}
                variant="primary"
                fullWidth
                className="h-14 text-lg"
            >
                Confirm {currency}{amount}
            </Button>
          </>
        )}

        {step === 'PROCESSING' && (
          <div className="py-16 flex flex-col items-center justify-center animate-fade-in">
            <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 border-[3px] border-slate-800 rounded-full"></div>
                <div className="absolute inset-0 border-[3px] border-app-primary border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-app-primary/20 rounded-full blur-xl animate-pulse"></div>
                </div>
            </div>
            <h3 className="text-white text-2xl font-bold mb-2 tracking-tight">Processing</h3>
            <p className="text-slate-500 text-sm font-medium">Connecting to bank...</p>
          </div>
        )}

        {step === 'SUCCESS' && (
          <div className="py-16 flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-black mb-6 animate-pop shadow-[0_0_40px_-10px_rgba(34,197,94,0.6)]">
                <CheckCircleIcon />
            </div>
            <h3 className="text-white text-3xl font-bold mb-2 animate-slide-up tracking-tight">Paid Successfully</h3>
            <p className="text-slate-400 text-sm animate-slide-up delay-100">Adding you to the group...</p>
          </div>
        )}

        {step === 'FAILED' && (
           <div className="py-12 flex flex-col items-center justify-center animate-scale-in">
             <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-6 animate-pop">
                <XCircleIcon />
             </div>
             <h3 className="text-white text-2xl font-bold mb-2">Transaction Failed</h3>
             <p className="text-slate-500 text-sm mb-8">Your bank declined the transaction.</p>
             <Button 
                onClick={() => setStep('SELECT')}
                variant="secondary"
                fullWidth
             >
                Try Again
             </Button>
           </div>
        )}

      </div>
    </div>
  );
};

export default PaymentModal;
