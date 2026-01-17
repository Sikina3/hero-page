import { ReactNode } from 'react';

interface ButtonProps {
    children: ReactNode;
    variant?: 'primary' | 'outline';
    icon?: ReactNode;
    iconPosition?: 'left' | 'right';
    className?: string;
}

export default function Button({
    children,
    variant = 'primary',
    icon,
    iconPosition = 'left',
    className = ''
}: ButtonProps) {
    const baseStyles = "flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 active:scale-95";

    const variants = {
        primary: "bg-gradient-to-r from-neon-green to-dark-green text-background shadow-[0_10px_20px_rgba(113,220,174,0.2)]",
        outline: "border border-neon-green/30 text-neon-green hover:bg-neon-green/10"
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className} animate-fade-in-up [animation-delay:600ms]`}>
            {icon && iconPosition === 'left' && <span className="text-xl">{icon}</span>}
            {children}
            {icon && iconPosition === 'right' && <span className="text-xl">{icon}</span>}
        </button>
    );
}
