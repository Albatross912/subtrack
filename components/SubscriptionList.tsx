
import React, { useState, useEffect } from 'react';
import { Group, User } from '../types';
import { ChevronRightIcon, UsersIcon } from './Icons';
import Skeleton from './Skeleton';

interface SubscriptionListProps {
    groups: Group[];
    currentUser: User | null;
    onManage: (group: Group) => void;
}

const SubscriptionList: React.FC<SubscriptionListProps> = ({ groups, currentUser, onManage }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
      const timer = setTimeout(() => setIsLoading(false), 800); // Slightly faster perception
      return () => clearTimeout(timer);
  }, []);

  const getDaysLeft = (date: Date) => {
      const diff = new Date(date).getTime() - new Date().getTime();
      const days = Math.ceil(diff / (1000 * 3600 * 24));
      return days > 0 ? days : 0;
  };

  return (
    <div className="mb-24">
      <div className="flex justify-between items-end mb-4 px-1">
        <h2 className="text-white text-xl font-bold tracking-tight">Your Subscriptions</h2>
        <button className="text-app-primary text-sm font-medium flex items-center gap-1 hover:text-indigo-400 transition-colors">
            View All <ChevronRightIcon />
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
            {[1, 2].map(i => (
                <div key={i} className="bg-app-card rounded-3xl p-5">
                    <div className="flex items-start gap-4 mb-4">
                        <Skeleton width={48} height={48} variant="rect" className="rounded-2xl" />
                        <div className="flex-1 space-y-2">
                             <Skeleton width="60%" height={20} />
                             <Skeleton width="40%" height={14} />
                        </div>
                    </div>
                    <Skeleton width="100%" height={40} className="rounded-xl" />
                </div>
            ))}
        </div>
      ) : groups.length === 0 ? (
          <div className="bg-app-card rounded-3xl p-10 text-center animate-fade-in border border-app-border border-dashed">
              <p className="text-slate-400 text-sm font-medium mb-2">No active subscriptions</p>
              <p className="text-slate-600 text-xs">Join a group from Explore to save money.</p>
          </div>
      ) : (
        <div className="flex flex-col gap-4 animate-fade-in">
            {groups.map((group) => {
                const myMemberInfo = group.members.find(m => m.id === currentUser?.phoneNumber || m.name === currentUser?.name);
                const isAdmin = myMemberInfo?.isOwner;
                const daysLeft = getDaysLeft(group.expiresAt);
                
                return (
                <div 
                    key={group.id} 
                    onClick={() => onManage(group)}
                    className="bg-app-card rounded-3xl p-5 shadow-premium active:scale-[0.98] transition-transform duration-200 cursor-pointer group relative overflow-hidden"
                >
                    {/* Subtle Selection Highlight */}
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors"></div>

                    {/* Header */}
                    <div className="flex justify-between items-start mb-5 relative z-10">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg" style={{ backgroundColor: group.color }}>
                                {group.productName[0]}
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg leading-tight tracking-tight">{group.productName}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    {isAdmin && (
                                        <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                                            Admin
                                        </span>
                                    )}
                                    <span className="text-slate-500 text-xs flex items-center gap-1">
                                        <UsersIcon /> {group.members.length}/{group.maxMembers}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-white font-bold text-xl tracking-tight">{group.currency}{group.costPerMember}</span>
                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">/mo</p>
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between relative z-10">
                         <div className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide border ${
                                group.status === 'COMPLETED' 
                                ? 'bg-green-500/10 text-green-500 border-green-500/20' 
                                : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                            }`}>
                                {group.status === 'COMPLETED' ? 'Active' : group.status}
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-500">
                            <div className={`w-2 h-2 rounded-full ${daysLeft < 5 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                            <span className="text-xs font-medium">{daysLeft} days left</span>
                        </div>
                    </div>

                </div>
                );
            })}
        </div>
      )}
    </div>
  );
};

export default SubscriptionList;
