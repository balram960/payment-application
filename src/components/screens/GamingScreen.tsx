import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { mockUser, mockGamingRewards } from '../../data/mockData';
import { 
  Gamepad2, 
  Trophy, 
  Gift, 
  TrendingUp, 
  Zap,
  Star,
  Target,
  Plus,
  Clock
} from 'lucide-react';

interface GamingScreenProps {
  onTabChange: (tab: string) => void;
}

export const GamingScreen: React.FC<GamingScreenProps> = ({ onTabChange }) => {
  const [topupAmount, setTopupAmount] = useState<string>('');
  const [selectedGame, setSelectedGame] = useState<string>('');

  const gameCategories = [
    { id: 'pc', title: 'PC Gaming', icon: '🖥️', color: 'from-blue-500 to-purple-600' },
    { id: 'mobile', title: 'Mobile Games', icon: '📱', color: 'from-green-500 to-blue-500' },
    { id: 'console', title: 'Console Gaming', icon: '🎮', color: 'from-purple-500 to-pink-500' },
    { id: 'crypto', title: 'Crypto Games', icon: '₿', color: 'from-yellow-500 to-orange-500' }
  ];

  const topupAmounts = [10, 25, 50, 100, 200];

  const investmentOptions = [
    { title: 'Gaming Stocks Portfolio', return: '+12.5%', amount: '$250', risk: 'Medium' },
    { title: 'ESports Teams Fund', return: '+18.2%', amount: '$150', risk: 'High' },
    { title: 'Game Development ETF', return: '+8.9%', amount: '$300', risk: 'Low' }
  ];

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Gaming Hub</h1>
        <p className="text-gray-600">Top-up, invest & earn rewards</p>
      </div>

      {/* Gaming Stats */}
      <Card gradient className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Gaming Wallet</h2>
          <Gamepad2 className="w-6 h-6 text-purple-600" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{mockUser.gamingPoints}</p>
            <p className="text-sm text-gray-600">Gaming Points</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">$847</p>
            <p className="text-sm text-gray-600">Gaming Balance</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">15</p>
            <p className="text-sm text-gray-600">Rewards Earned</p>
          </div>
        </div>
      </Card>

      {/* Gaming Categories */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Gaming Categories</h3>
        <div className="grid grid-cols-2 gap-4">
          {gameCategories.map((category) => (
            <Card
              key={category.id}
              hover
              className={`p-4 cursor-pointer bg-gradient-to-br ${category.color} text-white`}
              onClick={() => setSelectedGame(category.id)}
            >
              <div className="text-center space-y-2">
                <div className="text-2xl">{category.icon}</div>
                <h4 className="font-semibold">{category.title}</h4>
                <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                  Explore
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Top-up Section */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <Plus className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">Quick Top-up</h3>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {topupAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => setTopupAmount(amount.toString())}
              className={`px-4 py-2 rounded-lg transition-colors ${
                topupAmount === amount.toString()
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-purple-50'
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>

        <div className="flex space-x-3">
          <input
            type="number"
            value={topupAmount}
            onChange={(e) => setTopupAmount(e.target.value)}
            placeholder="Custom amount"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          <Button>
            Top-up ${topupAmount || '0'}
          </Button>
        </div>
      </Card>

      {/* Gaming Investments */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Gaming Investments</h3>
          </div>
          <Button variant="outline" size="sm">View All</Button>
        </div>

        <div className="space-y-3">
          {investmentOptions.map((investment, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-medium text-gray-900">{investment.title}</h4>
                <p className="text-sm text-gray-600">Risk: {investment.risk}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-green-600">{investment.return}</p>
                <p className="text-sm text-gray-600">{investment.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Rewards Section */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <Gift className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-semibold text-gray-900">Available Rewards</h3>
        </div>

        <div className="space-y-4">
          {mockGamingRewards.map((reward) => (
            <div key={reward.id} className="border border-gray-200 rounded-xl p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-gray-900">{reward.title}</h4>
                    {reward.claimed && <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Claimed</span>}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center text-purple-600">
                      <Star className="w-4 h-4 mr-1" />
                      {reward.pointsRequired} points
                    </span>
                    <span className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      Expires {formatDate(reward.expiresAt)}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  {reward.claimed ? (
                    <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-sm">
                      {reward.code}
                    </div>
                  ) : mockUser.gamingPoints >= reward.pointsRequired ? (
                    <Button size="sm">Claim</Button>
                  ) : (
                    <Button variant="outline" size="sm" disabled>
                      Need {reward.pointsRequired - mockUser.gamingPoints} more
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};