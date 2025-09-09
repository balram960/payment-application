import React from 'react';
import { Home, Send, CreditCard, MapPin, User, Gamepad2 } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'payments', icon: Send, label: 'Pay' },
    { id: 'gaming', icon: Gamepad2, label: 'Gaming' },
    { id: 'offers', icon: CreditCard, label: 'Offers' },
    { id: 'nearby', icon: MapPin, label: 'Nearby' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 z-50">
      <div className="flex justify-between max-w-md mx-auto">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 ${
              activeTab === id
                ? 'text-purple-600 bg-purple-50'
                : 'text-gray-500 hover:text-purple-600'
            }`}
          >
            <Icon className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};