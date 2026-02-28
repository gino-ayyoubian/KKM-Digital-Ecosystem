import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    // Base styles ensuring accessibility, focus states, and smooth transitions
    const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kkm-blue-light disabled:pointer-events-none disabled:opacity-50";
    
    // Exact brand color mappings
    const variants = {
      primary: "bg-kkm-blue-dark text-white hover:bg-[#003d7a] shadow-sm",
      secondary: "bg-kkm-blue-light text-white hover:bg-[#008cbf] shadow-sm",
      outline: "border border-slate-300 bg-transparent hover:bg-slate-50 text-kkm-graphite dark:border-zinc-700 dark:text-slate-200 dark:hover:bg-zinc-800",
      ghost: "bg-transparent hover:bg-slate-100 text-kkm-graphite dark:text-slate-200 dark:hover:bg-zinc-800",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 py-2 text-sm",
      lg: "h-12 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
