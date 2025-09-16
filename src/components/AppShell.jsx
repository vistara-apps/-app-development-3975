import React from 'react';
import { Map, Plus, Scan, User, Menu } from 'lucide-react';
import useAppStore from '../stores/useAppStore';

const AppShell = ({ children }) => {
  const { currentView, setCurrentView } = useAppStore();

  const navItems = [
    { id: 'map', icon: Map, label: 'Explore' },
    { id: 'create', icon: Plus, label: 'Create' },
    { id: 'ar', icon: Scan, label: 'AR View' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-surface/50 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <h1 className="text-xl font-semibold text-text-primary">ChronoStatues</h1>
          </div>
          <button className="p-2 hover:bg-surface/50 rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t border-surface/50 px-6 py-2">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-around">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setCurrentView(id)}
                className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-colors ${
                  currentView === id
                    ? 'text-primary bg-primary/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AppShell;