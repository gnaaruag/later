import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  fullWidth = false,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-[10px] font-bold text-base transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed lowercase border-[2.5px]';

  const variantStyles = {
    primary: 'bg-primary-pink text-white border-primary-teal hover:bg-orange shadow-[5px_5px_0_var(--primary-teal)]',
    secondary: 'bg-white text-primary-pink border-primary-teal hover:bg-pink-light shadow-[5px_5px_0_var(--primary-teal)]',
    danger: 'bg-white text-red-500 border-red-500 hover:bg-red-50 shadow-[5px_5px_0_#ef4444]',
  };

  const widthStyles = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${widthStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
