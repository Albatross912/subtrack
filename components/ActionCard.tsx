
import React from 'react';
import { PlusIcon } from './Icons';

const ActionCard: React.FC = () => {
  return (
    <div className="w-full relative group cursor-pointer mb-8 active:scale-95 transition-transform duration-200">
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-40 group-hover:opacity-70 transition duration-500"></div>
      
      {/* Card Content */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 rounded-3xl p-6 border border-white/10 shadow-2xl flex items-center gap-5 overflow-hidden">
        
        {/* Decorative Circle */}
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-lg">
          <PlusIcon />
        </div>
        
        <div className="flex-1 z-10">
          <h3 className="text-white font-bold text-xl tracking-tight leading-tight">Add Subscriptions</h3>
          <p className="text-indigo-100 text-sm opacity-80 mt-1 font-medium">Track expenses & split costs</p>
        </div>

        {/* Arrow hint */}
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>
    </div>
  );
};

export default ActionCard;
