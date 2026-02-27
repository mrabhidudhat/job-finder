import * as React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
        const variants = {
            primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow active:bg-blue-800',
            secondary: 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm active:bg-slate-100',
            outline: 'bg-transparent border border-slate-200 text-slate-700 hover:bg-slate-50 active:bg-slate-100',
            ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200',
            danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm active:bg-red-800',
        };

        const sizes = {
            sm: 'h-8 px-3 text-xs',
            md: 'h-10 px-4 py-2',
            lg: 'h-12 px-6 text-lg',
            icon: 'h-10 w-10 p-2 flex items-center justify-center',
        };

        return (
            <button
                className={cn(
                    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50',
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = 'Button';

export { Button };
