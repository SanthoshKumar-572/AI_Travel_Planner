import React from 'react';
import { Sidebar } from '../components/common/Sidebar';
import { Header } from '../components/common/Header';
import { FloatingAIAssistant } from '../components/assistant/FloatingAIAssistant';

export const DashboardLayout = ({ children, currentView, onNavigate, currentTrip }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'trips', label: 'My Trips', icon: 'flight_takeoff' },
    { id: 'plan', label: 'Plan a Trip', icon: 'add_circle' },
    { id: 'itinerary', label: 'My Itineraries', icon: 'map' },
    { id: 'explore', label: 'Places', icon: 'place' },
    { id: 'expenses', label: 'Expenses', icon: 'payments' },
    { id: 'assistant', label: 'Travel Assistant', icon: 'chat_bubble' }
  ];

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col md:flex-row font-sans selection:bg-primary selection:text-on-primary relative">
      {/* Desktop Sidebar */}
      <Sidebar currentView={currentView} onNavigate={onNavigate} navItems={navItems} />

      {/* Main Content View Container */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 md:pb-12">
        {/* Mobile Header */}
        <Header onNavigate={onNavigate} />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-10 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Floating Bottom-Right AI Assistant Module Icon */}
      {currentView !== 'assistant' && (
        <FloatingAIAssistant currentTrip={currentTrip} onNavigate={onNavigate} />
      )}

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-surface/95 backdrop-blur-md border-t border-outline-variant/30 z-50 flex justify-around items-center h-16 px-2">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-sans ${
            currentView === 'dashboard' ? 'text-primary font-bold' : 'text-secondary'
          }`}
        >
          <span className={`material-symbols-outlined text-[22px] ${currentView === 'dashboard' ? 'fill' : ''}`}>dashboard</span>
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => onNavigate('plan')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-sans ${
            currentView === 'plan' ? 'text-primary font-bold' : 'text-secondary'
          }`}
        >
          <span className={`material-symbols-outlined text-[22px] ${currentView === 'plan' ? 'fill' : ''}`}>add_circle</span>
          <span>Plan</span>
        </button>

        <button
          onClick={() => onNavigate('trips')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-sans ${
            currentView === 'trips' || currentView === 'itinerary' ? 'text-primary font-bold' : 'text-secondary'
          }`}
        >
          <span className={`material-symbols-outlined text-[22px] ${currentView === 'trips' ? 'fill' : ''}`}>flight_takeoff</span>
          <span>Trips</span>
        </button>

        <button
          onClick={() => onNavigate('expenses')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-sans ${
            currentView === 'expenses' ? 'text-primary font-bold' : 'text-secondary'
          }`}
        >
          <span className={`material-symbols-outlined text-[22px] ${currentView === 'expenses' ? 'fill' : ''}`}>payments</span>
          <span>Expenses</span>
        </button>

        <button
          onClick={() => onNavigate('assistant')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-sans ${
            currentView === 'assistant' ? 'text-primary font-bold' : 'text-secondary'
          }`}
        >
          <span className={`material-symbols-outlined text-[22px] ${currentView === 'assistant' ? 'fill' : ''}`}>chat_bubble</span>
          <span>Help</span>
        </button>
      </div>
    </div>
  );
};



