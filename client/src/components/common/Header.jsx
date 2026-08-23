import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from './BrandLogo';

export const Header = ({ onNavigate }) => {
  const { user } = useAuth();

  return (
    <header className="md:hidden flex items-center justify-between px-6 h-20 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 sticky top-0 z-30">
      <BrandLogo onClick={() => onNavigate('dashboard')} size="sm" variant="dark" />
      <button
        onClick={() => onNavigate('profile')}
        className="w-9 h-9 rounded-full bg-primary-container text-on-primary font-serif font-semibold text-xs flex items-center justify-center border border-outline-variant/30 shadow-sm"
      >
        {user?.name?.[0] || 'T'}
      </button>
    </header>
  );
};

