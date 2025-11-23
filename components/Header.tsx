import React from 'react';
import { BellIcon } from './Icons';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  unreadCount?: number;
  onOpenNotifications?: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, unreadCount = 0, onOpenNotifications }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-3">
        <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-800">
            <img 
                src={user?.avatarUrl || "https://picsum.photos/100/100"} 
                alt="Profile" 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
            />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-app-primary rounded-full border-2 border-black"></div>
        </div>
        
        <div>
          <p className="text-slate-400 text-xs font-medium mb-0.5">Welcome back,</p>
          <h1 className="text-white font-bold text-lg">{user ? user.name.split(' ')[0] : 'Guest'}</h1>
        </div>
      </div>
      
      <button 
        onClick={onOpenNotifications}
        className="w-10 h-10 rounded-full bg-app-card border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors relative"
      >
        <BellIcon />
        {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-app-card flex items-center justify-center">
            </span>
        )}
      </button>
    </div>
  );
};

export default Header;