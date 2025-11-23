
import React from 'react';
import { HomeIcon, ExploreIcon, WalletIcon, ChatIcon, AccountIcon } from './Icons';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <HomeIcon active={activeTab === 'home'} /> },
    { id: 'explore', label: 'Explore', icon: <ExploreIcon active={activeTab === 'explore'} /> },
    { id: 'wallet', label: 'Wallet', icon: <WalletIcon active={activeTab === 'wallet'} /> },
    { id: 'chat', label: 'Chat', icon: <ChatIcon active={activeTab === 'chat'} /> },
    { id: 'account', label: 'Account', icon: <AccountIcon active={activeTab === 'account'} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#09090b]/90 backdrop-blur-lg border-t border-white/5 pb-safe pt-2 z-50">
        <div className="max-w-md mx-auto px-6 h-[70px] flex justify-between items-start">
        {navItems.map((item) => (
            <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="flex flex-col items-center gap-1 pt-3 group w-12 focus:outline-none"
            >
            <div className={`transition-all duration-300 ${activeTab === item.id ? 'scale-105' : 'group-active:scale-90 opacity-70 group-hover:opacity-100'}`}>
                {item.icon}
            </div>
            <span className={`text-[10px] font-bold tracking-wide transition-colors duration-300 ${activeTab === item.id ? 'text-white' : 'text-slate-500'}`}>
                {item.label}
            </span>
            </button>
        ))}
        </div>
    </div>
  );
};

export default BottomNav;
