import React from 'react';
import { COLOR_ACCENT } from '../utils/mediaGenerators';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = '',
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-bold tracking-wide cursor-pointer transition-all hover:brightness-105 active:scale-95 text-[#071A11] ${className}`}
      style={{
        background: COLOR_ACCENT,
        color: '#071A11',
        fontFamily: 'var(--font-body)',
        letterSpacing: '0.04em',
      }}
      {...rest}
    >
      {children}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = '',
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-semibold tracking-wide cursor-pointer transition-all hover:bg-white/10 ${className}`}
      style={{
        border: '1px solid rgba(255,253,241,0.2)',
        color: '#FFFDF1',
        fontFamily: 'var(--font-body)',
        letterSpacing: '0.04em',
      }}
      {...rest}
    >
      {children}
    </button>
  );
};
