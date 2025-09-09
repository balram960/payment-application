import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { mockUser, mockTransactions } from '../../data/mockData';
import { 
  User, 
  Settings, 
  CreditCard, 
  Shield, 
  Bell, 
  HelpCircle, 
  LogOut,
  Edit,
  Eye,
  EyeOff,
  Star,
  TrendingUp,
  Gift,
  ChevronRight,
  Smartphone,
  Mail,
  MapPin
} from 'lucide-react';

interface ProfileScreenProps {
  onTabChange: (tab: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onTabChange }) => {
  const [showBalance, setShowBalance] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD' 
    }).format(amount);
  };

  const getUserClassInfo = (userClass: string) => {
    const info = {
      premium: { color: 'from-yellow-400 to-yellow-600', benefits: '∞ No Limits • Premium Support • Exclusive Deals' },
      middle: { color: 'from-blue-400 to-blue-600', benefits: 'Enhanced Discounts • Gaming Rewards • Priority Support' },
      low: { color: 'from-green-400 to-green-600', benefits: 'Maximum Discounts • Special Offers • Financial Support' }
    };
    return info[userClass as keyof typeof info] || info.middle;
  };

  const classInfo = getUserClassInfo(mockUser.userClass);

  const menuItems = [
    { icon: CreditCard, title: 'Payment Methods', subtitle: 'Manage cards & accounts', action: () => {} },
    { icon: Shield, title: 'Security', subtitle: 'Privacy & security settings', action: () => {} },
    { icon: Bell, title: 'Notifications', subtitle: 'Manage notifications', hasToggle: true },
    { icon: Settings, title: 'App Settings', subtitle: 'Language, theme, & more', action: () => {} },
    { icon: HelpCircle, title: 'Help & Support', subtitle: '24/7 customer support', action: () => {} }
  ];

  const stats = [
    { label: 'Total Transactions', value: mockTransactions.length.toString(), icon: CreditCard },
    { label: 'Money Saved', value: formatCurrency(mockUser.totalSavings), icon: TrendingUp },
    { label: 'Gaming Points', value: mockUser.gamingPoints.toString(), icon: Gift }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card gradient className="p-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="relative">
            <img 
              src={mockUser.avatar} 
              alt="Profile" 
              className="w-16 h-16 rounded-full object-cover"
            />
            <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
              <Edit className="w-3 h-3 text-white" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{mockUser.name}</h2>
            <p className="text-gray-600 flex items-center">
              <Mail className="w-4 h-4 mr-1" />
              {mockUser.email}
            </p>
            <p className="text-gray-600 flex items-center">
              <Smartphone className="w-4 h-4 mr-1" />
              {mockUser.phone}
            </p>
          </div>
        </div>

        {/* User Class Badge */}
        <div className={`bg-gradient-to-r ${classInfo.color} text-white p-4 rounded-xl`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span className="font-semibold text-lg">
                {mockUser.userClass.charAt(0).toUpperCase() + mockUser.userClass.slice(1)} Class
              </span>
            </div>
            <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
              Upgrade
            </Button>
          </div>
          <p className="text-sm opacity-90">{classInfo.benefits}</p>
        </div>
      </Card>

      {/* Balance Overview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Account Overview</h3>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
          </button>
        </div>
        <div className="text-center mb-6">
          <p className="text-3xl font-bold text-gray-900">
            {showBalance ? formatCurrency(mockUser.balance) : '• • • •'}
          </p>
          <p className="text-gray-600">Available Balance</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-3 bg-gray-50 rounded-xl">
              <stat.icon className="w-5 h-5 mx-auto text-purple-600 mb-2" />
              <p className="text-lg font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          variant="outline"
          className="h-16 flex-col"
          onClick={() => onTabChange('gaming')}
        >
          <Gift className="w-6 h-6 mb-1" />
          Gaming Hub
        </Button>
        <Button
          variant="outline"
          className="h-16 flex-col"
          onClick={() => onTabChange('offers')}
        >
          <TrendingUp className="w-6 h-6 mb-1" />
          My Offers
        </Button>
      </div>

      {/* Menu Items */}
      <Card className="divide-y divide-gray-200">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={item.action}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.subtitle}</p>
              </div>
            </div>
            {item.hasToggle ? (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            )}
          </div>
        ))}
      </Card>

      {/* App Info */}
      <Card className="p-6 text-center">
        <h3 className="font-semibold text-gray-900 mb-2">PayPro v2.1.0</h3>
        <p className="text-sm text-gray-600 mb-4">
          The future of digital payments with gaming rewards and smart discounts
        </p>
        <div className="flex justify-center space-x-4">
          <Button variant="outline" size="sm">Rate App</Button>
          <Button variant="outline" size="sm">Share</Button>
        </div>
      </Card>

      {/* Logout */}
      <Button
        variant="secondary"
        className="w-full bg-red-600 hover:bg-red-700 text-white"
        icon={LogOut}
      >
        Sign Out
      </Button>

      {/* Bottom Padding for Navigation */}
      <div className="h-20"></div>
    </div>
  );
};