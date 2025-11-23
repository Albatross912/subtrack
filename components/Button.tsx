
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  isLoading = false,
  fullWidth = false,
  icon,
  className = '',
  disabled,
  ...props
}) => {
  
  const baseStyles = "relative flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-300 active:scale-[0.96] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#000000]";
  
  const sizes = "py-4 px-6 text-sm tracking-wide";
  
  // Updated Primary with Glow
  const variants = {
    primary: "bg-app-primary hover:bg-indigo-500 text-white shadow-glow border border-transparent",
    secondary: "bg-app-surface hover:bg-slate-800 text-white border border-app-border focus:ring-slate-500",
    danger: "bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 focus:ring-red-500",
    ghost: "bg-transparent hover:bg-white/5 text-slate-400 hover:text-white",
  };

  const disabledStyles = "opacity-50 cursor-not-allowed active:scale-100 shadow-none";

  return (
    <button
      className={`
        ${baseStyles} 
        ${sizes} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''} 
        ${(disabled || isLoading) ? disabledStyles : ''}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing
        </>
      ) : (
        <>
          {icon && <span className="text-lg">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
