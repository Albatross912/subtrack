import React from 'react';
import { AppNotification } from '../types';
import { XIcon, TrashIcon, BellIcon, CheckCircleIcon, ShieldIcon, UsersIcon } from './Icons';

interface NotificationsSheetProps {
  notifications: AppNotification[];
  onClose: () => void;
  onClearAll: () => void;
  onMarkAllRead: () => void;
}

const NotificationsSheet: React.FC<NotificationsSheetProps> = ({ notifications, onClose, onClearAll, onMarkAllRead }) => {
  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300" onClick={onClose}></div>
      
      <div className="bg-[#18181b] w-full max-w-md rounded-t-3xl sm:rounded-3xl h-[80vh] flex flex-col relative z-10 animate-slide-up border-t sm:border border-slate-800 shadow-2xl shadow-black">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Notifications
                <span className="bg-app-primary text-xs px-2 py-0.5 rounded-full animate-pop">{notifications.filter(n => !n.read).length}</span>
            </h2>
            <div className="flex items-center gap-4">
                {notifications.length > 0 && (
                    <button onClick={onClearAll} className="text-slate-400 hover:text-red-500 transition-colors active-press">
                        <TrashIcon />
                    </button>
                )}
                <button onClick={onClose} className="text-slate-400 hover:text-white active-press">
                    <XIcon />
                </button>
            </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
            {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 animate-fade-in">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-600">
                        <BellIcon />
                    </div>
                    <p>No notifications yet</p>
                </div>
            ) : (
                notifications.map((n, index) => (
                    <div 
                        key={n.id} 
                        className={`p-4 rounded-2xl border flex gap-4 relative animate-list-item transition-colors duration-200 ${n.read ? 'bg-app-card border-slate-800 opacity-70' : 'bg-slate-800/50 border-slate-700'}`}
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                         {!n.read && (
                             <div className="absolute top-4 right-4 w-2 h-2 bg-app-primary rounded-full animate-pulse"></div>
                         )}
                         
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                             n.type === 'SUCCESS' ? 'bg-green-900/20 text-green-500' :
                             n.type === 'WARNING' ? 'bg-yellow-900/20 text-yellow-500' :
                             n.type === 'ERROR' ? 'bg-red-900/20 text-red-500' :
                             'bg-blue-900/20 text-blue-500'
                         }`}>
                             {n.type === 'SUCCESS' ? <CheckCircleIcon /> :
                              n.type === 'WARNING' ? <ShieldIcon /> :
                              n.type === 'ERROR' ? <TrashIcon /> :
                              <UsersIcon />}
                         </div>

                         <div>
                             <h4 className="text-white font-bold text-sm">{n.title}</h4>
                             <p className="text-slate-400 text-xs mt-1">{n.message}</p>
                             <p className="text-slate-600 text-[10px] mt-2">{n.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                         </div>
                    </div>
                ))
            )}
        </div>
        
        {/* Footer */}
        {notifications.length > 0 && (
            <div className="p-6 border-t border-slate-800">
                <button 
                    onClick={onMarkAllRead}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all active-press"
                >
                    Mark all as read
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsSheet;