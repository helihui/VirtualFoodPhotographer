
import React from 'react';

interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    message?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', message }) => {
    const sizeClasses = {
        sm: 'w-6 h-6 border-2',
        md: 'w-10 h-10 border-4',
        lg: 'w-16 h-16 border-4',
    };

    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <div className={`animate-spin rounded-full ${sizeClasses[size]} border-brand-secondary border-t-transparent`}></div>
            {message && <p className="text-brand-secondary animate-pulse">{message}</p>}
        </div>
    );
};

export default Spinner;
