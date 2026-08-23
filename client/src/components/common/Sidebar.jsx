import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from './BrandLogo';

export const Sidebar = ({ currentView, onNavigate, navItems }) => {
  const { user, logout } = useAuth();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-surface border-r border-outline-variant/30 h-screen sticky top-0 z-40 p-6">
      {/* Brand Header */}
      <div className="mb-8 pb-4 border-b border-outline-variant/20">
        <BrandLogo onClick={() => onNavigate('dashboard')} size="md" variant="dark" />
      </div>

      {/* Main Nav Items */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[11px] font-sans font-semibold uppercase tracking-wider text-secondary">
          Menu
        </div>
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-sans font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-on-primary font-semibold shadow-sm'
                  : 'text-secondary hover:text-primary hover:bg-surface-container-low'
              }`}
            >
              <span className={`material-symbols-outlined text-[20px] ${isActive ? 'fill' : ''}`}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer User Section */}
      <div className="pt-4 border-t border-outline-variant/30 space-y-1.5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-serif text-sm font-semibold border border-outline-variant/30">
            {user?.name?.[0] || 'S'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-primary truncate">{user?.name || 'Santhosh'}</p>
            <p className="text-[11px] text-secondary truncate">{user?.email || 'santhosh@example.com'}</p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('profile')}
          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-sans font-medium transition ${
            currentView === 'profile'
              ? 'bg-primary text-on-primary font-semibold'
              : 'text-secondary hover:text-primary hover:bg-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">person</span>
          <span>Profile</span>
        </button>

        <button
          onClick={() => {
            logout();
            onNavigate('landing');
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-sans font-medium text-error hover:bg-error-container/20 transition"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};


