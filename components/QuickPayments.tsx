import React from 'react';
import { PlayStoreIcon, MobileIcon, SatelliteIcon, ZapIcon, ChevronRightIcon } from './Icons';
import { QuickPaymentItem } from '../types';

const paymentItems: QuickPaymentItem[] = [
  { id: '1', label: 'Playstore', icon: <PlayStoreIcon />, discount: '2.7% OFF' },
  { id: '2', label: 'Mobile', icon: <MobileIcon />, discount: 'UPTO 5.25%' },
  { id: '3', label: 'DTH', icon: <SatelliteIcon />, discount: 'UPTO 4.1%' },
  { id: '4', label: 'Electric', icon: <ZapIcon /> },
];

const QuickPayments: React.FC = () => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-end mb-4">
        <h2 className="text-white text-lg font-bold">Quick Payments</h2>
        <button className="text-app-primary text-sm font-medium flex items-center gap-1">
            View All <ChevronRightIcon />
        </button>
      </div>
      <p className="text-slate-500 text-xs mb-4 -mt-3">Pay bills and recharge instantly</p>

      <div className="grid grid-cols-4 gap-3">
        {paymentItems.map((item) => (
          <div key={item.id} className="flex flex-col items-center gap-2 group cursor-pointer">
            <div className="w-full aspect-square bg-app-card rounded-2xl border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-slate-700 transition-colors">
              <div className="text-slate-300 mb-1">{item.icon}</div>
              {item.discount && (
                <div className="absolute bottom-2 text-[0.6rem] font-bold text-green-500 bg-green-900/20 px-1.5 py-0.5 rounded">
                  {item.discount}
                </div>
              )}
            </div>
            <span className="text-slate-300 text-xs font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickPayments;