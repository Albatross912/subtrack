import React from 'react';
import { Group } from '../types';
import { UsersIcon, ChevronRightIcon, ClockIcon } from './Icons';

interface ActiveGroupsWidgetProps {
  groups: Group[];
  onGroupClick: (group: Group) => void;
}

const ActiveGroupsWidget: React.FC<ActiveGroupsWidgetProps> = ({ groups, onGroupClick }) => {
  if (groups.length === 0) return null;

  return (
    <div className="mb-8 animate-fade-in">
      <div className="flex justify-between items-end mb-3">
        <h2 className="text-white text-lg font-bold">Active Splits</h2>
        <button className="text-app-primary text-sm font-medium flex items-center gap-1">
            View All <ChevronRightIcon />
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
        {groups.map((group) => (
          <div 
            key={group.id} 
            onClick={() => onGroupClick(group)}
            className="min-w-[280px] bg-app-card rounded-2xl p-4 border border-slate-800 relative overflow-hidden cursor-pointer active:scale-95 transition-transform"
          >
            {/* Background Accent */}
            <div 
                className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 blur-xl"
                style={{ backgroundColor: group.color }}
            ></div>

            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg" style={{ backgroundColor: group.color }}>
                        {group.productName[0]}
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-sm">{group.productName}</h3>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                            group.status === 'FULL' 
                            ? 'bg-green-900/30 text-green-400 border-green-900/50' 
                            : 'bg-blue-900/30 text-blue-400 border-blue-900/50'
                        }`}>
                            {group.status}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center mb-3">
                <div className="flex -space-x-2">
                    {group.members.map((m, i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-app-card overflow-hidden bg-slate-700">
                             <img src={m.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${m.name}`} alt={m.name} />
                        </div>
                    ))}
                    {Array.from({ length: group.maxMembers - group.members.length }).map((_, i) => (
                        <div key={`empty-${i}`} className="w-8 h-8 rounded-full border-2 border-app-card bg-slate-800 flex items-center justify-center text-slate-600 text-xs border-dashed border-slate-600">
                            +
                        </div>
                    ))}
                </div>
                <div className="text-right">
                    <p className="text-slate-400 text-xs">Your share</p>
                    <p className="text-white font-bold">{group.currency}{group.costPerMember}</p>
                </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
                <ClockIcon />
                <span>Exp: {group.expiresAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveGroupsWidget;