import React, { useState, useEffect, useRef } from 'react';
import { SmartphoneIcon, LockIcon, ArrowLeftIcon } from './Icons';
import { User } from '../types';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];

  useEffect(() => {
    let interval: any;
    if (step === 'OTP' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('OTP');
      setTimer(30);
      setCanResend(false);
    }, 1000);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 4) return;
    
    setIsLoading(true);
    // Simulate verification
    setTimeout(() => {
      const user: User = {
        name: "Piyush Sharma", // Mocked user data
        email: "piyush.sharma@example.com",
        phoneNumber: phoneNumber,
        avatarUrl: "https://picsum.photos/100/100"
      };
      onLogin(user);
    }, 1500);
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    // Simulate resend API
    console.log("Resending OTP...");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 animate-fade-in">
      
      {step === 'PHONE' && (
        <div className="w-full max-w-xs">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-app-primary/20 rounded-2xl flex items-center justify-center mb-4">
               <SmartphoneIcon />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Welcome to SubTrack</h2>
            <p className="text-slate-400 text-center text-sm">Enter your mobile number to continue</p>
          </div>

          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Mobile Number</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium pointer-events-none">
                    +91
                </div>
                <input 
                  type="tel" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="98765 43210"
                  className="w-full bg-app-card border border-slate-800 rounded-xl py-4 pl-14 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-app-primary focus:ring-1 focus:ring-app-primary transition-all text-lg tracking-wide"
                  autoFocus
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={phoneNumber.length < 10 || isLoading}
              className="w-full bg-app-primary hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/30 active:scale-[0.98]"
            >
              {isLoading ? 'Sending Code...' : 'Get OTP'}
            </button>
          </form>
          
          <p className="mt-8 text-center text-xs text-slate-500">
            By clicking Get OTP, you agree to our <br/>
            <span className="text-app-primary cursor-pointer">Terms of Service</span> and <span className="text-app-primary cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      )}

      {step === 'OTP' && (
        <div className="w-full max-w-xs">
          <button 
            onClick={() => setStep('PHONE')}
            className="mb-8 p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeftIcon />
          </button>

          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-app-primary/20 rounded-2xl flex items-center justify-center mb-4 text-app-primary">
               <LockIcon />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Verification</h2>
            <p className="text-slate-400 text-center text-sm">
              Enter the 4-digit code sent to <br/>
              <span className="text-white font-medium">+91 {phoneNumber}</span>
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex justify-between gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={otpRefs[idx]}
                  type="text"
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-14 h-16 bg-app-card border border-slate-800 rounded-xl text-center text-2xl font-bold text-white focus:outline-none focus:border-app-primary focus:ring-1 focus:ring-app-primary transition-all"
                />
              ))}
            </div>

            <button 
              onClick={handleVerify}
              disabled={otp.some(d => !d) || isLoading}
              className="w-full bg-app-primary hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/30 active:scale-[0.98]"
            >
              {isLoading ? 'Verifying...' : 'Verify & Login'}
            </button>

            <div className="text-center">
                {canResend ? (
                    <button 
                        onClick={handleResend}
                        className="text-app-primary text-sm font-semibold hover:underline"
                    >
                        Resend OTP
                    </button>
                ) : (
                    <p className="text-slate-500 text-sm">
                        Resend code in <span className="text-white font-mono">{timer}s</span>
                    </p>
                )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AuthScreen;