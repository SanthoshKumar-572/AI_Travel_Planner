import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingPage } from './pages/landing/LandingPage';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/dashboard/Dashboard';
import { TripPlannerWizard } from './pages/planner/TripPlannerWizard';
import { TripDetails } from './pages/trips/TripDetails';
import { MyTripsPage } from './pages/trips/MyTripsPage';
import { ExplorePage } from './pages/explore/ExplorePage';
import { AIAssistant } from './pages/assistant/AIAssistant';
import { ExpenseTracker } from './pages/expenses/ExpenseTracker';
import { Profile } from './pages/profile/Profile';
import { SharedTrip } from './pages/trips/SharedTrip';
import { BrandLogo } from './components/common/BrandLogo';

const MainApp = () => {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState('landing');
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [shareToken, setShareToken] = useState(null);

  // Automatically handle navigation redirection based on auth state
  useEffect(() => {
    if (user) {
      if (currentView === 'landing' || currentView === 'login' || currentView === 'register') {
        setCurrentView('dashboard');
      }
    } else if (!loading) {
      const protectedViews = ['dashboard', 'plan', 'trips', 'itinerary', 'trip-details', 'explore', 'expenses', 'assistant', 'profile'];
      if (protectedViews.includes(currentView)) {
        setCurrentView('landing');
      }
    }
  }, [user, loading, currentView]);

  // Router / Navigation handler with protection
  const navigateTo = (view, tripId = null) => {
    if (tripId) {
      setSelectedTripId(tripId);
    }

    const protectedViews = ['dashboard', 'plan', 'trips', 'itinerary', 'trip-details', 'explore', 'expenses', 'assistant', 'profile'];
    if (protectedViews.includes(view) && !user) {
      setCurrentView('login');
      return;
    }
    setCurrentView(view);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-medium text-on-surface-variant">Setting up TripWise AI...</p>
      </div>
    );
  }

  // Public Unauthenticated Views
  if (currentView === 'landing') return <LandingPage onNavigate={navigateTo} />;
  if (currentView === 'login') return <Login onNavigate={navigateTo} />;
  if (currentView === 'register') return <Register onNavigate={navigateTo} />;
  if (currentView === 'forgot-password') return <ForgotPassword onNavigate={navigateTo} />;
  if (currentView === 'shared-trip') return <SharedTrip shareToken={shareToken} onNavigate={navigateTo} />;

  // Authenticated Dashboard Layout Shell
  return (
    <DashboardLayout currentView={currentView} onNavigate={navigateTo} currentTrip={{ _id: selectedTripId }}>
      {currentView === 'dashboard' && (
        <Dashboard
          onNavigate={navigateTo}
          onSelectTrip={(id) => navigateTo('trip-details', id)}
        />
      )}

      {currentView === 'plan' && (
        <TripPlannerWizard
          onNavigate={navigateTo}
          onTripGenerated={(id) => navigateTo('trip-details', id)}
        />
      )}

      {(currentView === 'trips' || currentView === 'itinerary') && (
        <MyTripsPage
          onNavigate={navigateTo}
          onSelectTrip={(id) => navigateTo('trip-details', id)}
        />
      )}

      {currentView === 'trip-details' && (
        <TripDetails
          tripId={selectedTripId}
          onNavigate={navigateTo}
          onOpenChat={() => navigateTo('assistant')}
        />
      )}

      {currentView === 'explore' && (
        <ExplorePage onNavigate={navigateTo} />
      )}

      {currentView === 'expenses' && (
        <ExpenseTracker />
      )}

      {currentView === 'assistant' && (
        <AIAssistant currentTrip={{ _id: selectedTripId }} />
      )}

      {currentView === 'profile' && (
        <Profile onNavigate={navigateTo} />
      )}
    </DashboardLayout>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
