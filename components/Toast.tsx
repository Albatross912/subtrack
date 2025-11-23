
import React, { useEffect } from 'react';
import { CheckCircleIcon, AlertTriangleIcon, InfoIcon, XIcon } from './Icons';

export interface ToastProps {
  id: string;
  title: string;
  message?: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  onClose: (id: string) => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const Toast: React.FC<ToastProps> = ({ id, title, message, type, onClose, action }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 5000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const bgColors = {
    INFO: 'bg-slate-800/90 border-slate-700',
    SUCCESS: 'bg-green-900/90 border-green-500/30',
    WARNING: 'bg-orange-900/90 border-orange-500/30',
    ERROR: 'bg-red-900/90 border-red-500/30'
  };

  const iconColors = {
    INFO: 'text-blue-400',
    SUCCESS: 'text-green-400',
    WARNING: 'text-orange-400',
    ERROR: 'text-red-400'
  };

  return (
    <div className={`pointer-events-auto w-full max-w-sm overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-md animate-slide-up ${bgColors[type]}`}>
      <div className="p-4">
        <div className="flex items-start">
          <div className={`flex-shrink-0 ${iconColors[type]}`}>
            {type === 'SUCCESS' ? <CheckCircleIcon /> : 
             type === 'WARNING' ? <AlertTriangleIcon /> : 
             type === 'ERROR' ? <XIcon /> : <InfoIcon />}
          </div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className="text-sm font-bold text-white">{title}</p>
            {message && <p className="mt-1 text-xs text-slate-300">{message}</p>}
            {action && (
                <button 
                    onClick={action.onClick}
                    className="mt-2 text-xs font-bold text-white underline decoration-slate-500 underline-offset-2 hover:text-app-primary"
                >
                    {action.label}
                </button>
            )}
          </div>
          <div className="ml-4 flex flex-shrink-0">
            <button
              type="button"
              className="inline-flex rounded-md text-slate-400 hover:text-slate-300 focus:outline-none"
              onClick={() => onClose(id)}
            >
              <XIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ToastContainer: React.FC<{ toasts: ToastProps[]; removeToast: (id: string) => void }> = ({ toasts, removeToast }) => {
    return (
        <div aria-live="assertive" className="pointer-events-none fixed inset-0 flex items-end px-4 py-6 sm:items-start sm:p-6 z-[100]">
            <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
                {toasts.map(t => (
                    <Toast key={t.id} {...t} onClose={removeToast} />
                ))}
            </div>
        </div>
    );
};

export default Toast;
