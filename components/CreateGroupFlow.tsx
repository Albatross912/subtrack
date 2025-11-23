
import React, { useState } from 'react';
import { Product } from '../types';
import { ArrowLeftIcon, CheckCircleIcon, UsersIcon, ShieldIcon, InfoIcon } from './Icons';

interface CreateGroupFlowProps {
  product: Product;
  onBack: () => void;
  onCreate: (config: { slots: number; duration: string }) => void;
}

const steps = [
  { id: 1, title: 'Configure Split', desc: 'Set members & duration' },
  { id: 2, title: 'Review Details', desc: 'Verify cost & terms' },
  { id: 3, title: 'Success', desc: 'Ready to invite' }
];

const CreateGroupFlow: React.FC<CreateGroupFlowProps> = ({ product, onBack, onCreate }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState({ slots: 4, duration: '30 Days' });
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const costPerMember = Math.ceil(product.price / config.slots);
  const savings = product.price - costPerMember;
  const savingsPercent = Math.round((savings / product.price) * 100);

  const handleNext = () => {
    if (currentStep === 1) setCurrentStep(2);
    else if (currentStep === 2 && acceptedTerms) {
      onCreate(config);
      // Parent handles navigation, but we could show a success state here if needed
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="w-full max-w-md bg-[#18181b] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-scale-in">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#18181b] z-10">
          <button onClick={currentStep === 1 ? onBack : () => setCurrentStep(currentStep - 1)} className="text-slate-400 hover:text-white">
            <ArrowLeftIcon />
          </button>
          <div className="flex items-center gap-2">
            {steps.map((s) => (
              <div key={s.id} className={`h-1.5 rounded-full transition-all duration-300 ${s.id === currentStep ? 'w-8 bg-app-primary' : s.id < currentStep ? 'w-4 bg-green-500' : 'w-4 bg-slate-800'}`} />
            ))}
          </div>
          <div className="w-6" /> {/* Spacer */}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth no-scrollbar">
          
          {/* Product Hero */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg" style={{ backgroundColor: product.color }}>
              {product.name[0]}
            </div>
            <div>
              <h2 className="text-white font-bold text-xl">{product.name}</h2>
              <p className="text-slate-400 text-sm">{product.description}</p>
            </div>
          </div>

          {currentStep === 1 && (
            <div className="space-y-6 animate-slide-up">
              {/* Slot Configuration */}
              <div className="bg-app-card border border-slate-800 rounded-2xl p-5">
                <label className="text-slate-400 text-xs uppercase font-bold mb-4 flex items-center gap-2">
                   <UsersIcon /> Split with how many?
                </label>
                
                <div className="grid grid-cols-5 gap-2 mb-4">
                  {[2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      onClick={() => setConfig({ ...config, slots: num })}
                      className={`aspect-square rounded-xl font-bold text-sm transition-all active:scale-95 ${
                        config.slots === num 
                          ? 'bg-app-primary text-white shadow-lg shadow-app-primary/20 ring-2 ring-app-primary ring-offset-2 ring-offset-[#18181b]' 
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                
                <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 text-sm">Your Share</span>
                  <span className="text-white font-bold text-lg">₹{Math.ceil(product.price / config.slots)}<span className="text-xs text-slate-500 font-normal">/mo</span></span>
                </div>
              </div>

              {/* Savings Badge */}
              <div className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-2xl p-4 flex items-center gap-3">
                <div className="bg-green-500/20 p-2 rounded-full text-green-400">
                  <CheckCircleIcon />
                </div>
                <div>
                  <p className="text-green-400 font-bold text-sm">Save {savingsPercent}% monthly</p>
                  <p className="text-slate-500 text-xs">That's ₹{savings * 12} saved per year!</p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-slide-up">
              {/* Summary Card */}
              <div className="bg-app-card border border-slate-800 rounded-2xl p-5">
                <h3 className="text-white font-bold text-sm mb-4">Order Summary</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Subscription Cost</span>
                    <span className="text-white">₹{product.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Group Size</span>
                    <span className="text-white">{config.slots} Members</span>
                  </div>
                  <div className="h-px bg-slate-800 my-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300 font-medium">You Pay (Admin)</span>
                    <span className="text-app-primary font-bold text-xl">₹{Math.ceil(product.price / config.slots)}</span>
                  </div>
                </div>
                
                <div className="flex gap-2 text-[10px] text-slate-500 bg-slate-900 p-2 rounded-lg">
                  <InfoIcon />
                  <p>You will be charged the full amount of ₹{product.price} only after the group is full. For now, just pay your share.</p>
                </div>
              </div>

              {/* Terms */}
              <label className="flex gap-3 items-start cursor-pointer group">
                <div className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center transition-colors ${acceptedTerms ? 'bg-app-primary border-app-primary' : 'border-slate-600 group-hover:border-slate-500'}`}>
                  {acceptedTerms && <div className="text-white"><CheckCircleIcon /></div>}
                </div>
                <input type="checkbox" className="hidden" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} />
                <div className="text-xs text-slate-400">
                  I agree to manage the credentials securely and share them with members once the group is full.
                </div>
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800 bg-[#18181b]">
          <button 
            onClick={handleNext}
            disabled={currentStep === 2 && !acceptedTerms}
            className="w-full bg-app-primary hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {currentStep === 1 ? 'Continue' : 'Create & Pay'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default CreateGroupFlow;
