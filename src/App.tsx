import React, { useState } from 'react';
import { Navigation } from './components/layout/Navigation';
import { HomeScreen } from './components/screens/HomeScreen';
import { PaymentScreen } from './components/screens/PaymentScreen';
import { GamingScreen } from './components/screens/GamingScreen';
import { OffersScreen } from './components/screens/OffersScreen';
import { NearbyScreen } from './components/screens/NearbyScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onTabChange={setActiveTab} />;
      case 'payments':
        return <PaymentScreen onTabChange={setActiveTab} />;
      case 'gaming':
        return <GamingScreen onTabChange={setActiveTab} />;
      case 'offers':
        return <OffersScreen onTabChange={setActiveTab} />;
      case 'nearby':
        return <NearbyScreen onTabChange={setActiveTab} />;
      case 'profile':
        return <ProfileScreen onTabChange={setActiveTab} />;
      default:
        return <HomeScreen onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="max-w-md mx-auto bg-white min-h-screen relative">
        <div className="px-6 py-8 pb-24">
          {renderScreen()}
        </div>
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </main>
    </div>
  );
}

export default App;