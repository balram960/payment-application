import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { mockUser, mockTransactions } from '../../data/mockData';
import { 
  Eye, 
  EyeOff, 
  Send, 
  QrCode, 
  CreditCard, 
  TrendingUp, 
  Gift,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

interface HomeScreenProps {
  onTabChange: (tab: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onTabChange }) => {
  const [showBalance, setShowBalance] = React.useState(true);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD' 
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'received': return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'sent': return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      default: return <CreditCard className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hello, {mockUser.name}!</h1>
          <p className="text-gray-600">Welcome back to PayPro</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
          <img 
            src={mockUser.avatar} 
            alt="Profile" 
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </div>

      {/* Balance Card */}
      <Card gradient className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Available Balance</h2>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
          </button>
        </div>
        <div className="space-y-2">
          <p className="text-3xl font-bold text-gray-900">
            {showBalance ? formatCurrency(mockUser.balance) : '• • • •'}
          </p>
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-green-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              Saved: {formatCurrency(mockUser.totalSavings)}
            </span>
            <span className="text-purple-600 flex items-center">
              <Gift className="w-4 h-4 mr-1" />
              Gaming Points: {mockUser.gamingPoints}
            </span>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        <Button
          variant="outline"
          size="sm"
          icon={Send}
          onClick={() => onTabChange('payments')}
          className="flex-col h-20 text-xs"
        >
          Send
        </Button>
        <Button
          variant="outline"
          size="sm"
          icon={QrCode}
          onClick={() => onTabChange('payments')}
          className="flex-col h-20 text-xs"
        >
          QR Pay
        </Button>
        <Button
          variant="outline"
          size="sm"
          icon={CreditCard}
          onClick={() => onTabChange('offers')}
          className="flex-col h-20 text-xs"
        >
          Bills
        </Button>
        <Button
          variant="outline"
          size="sm"
          icon={Gift}
          onClick={() => onTabChange('gaming')}
          className="flex-col h-20 text-xs"
        >
          Gaming
        </Button>
      </div>

      {/* Recent Transactions */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="space-y-4">
          {mockTransactions.slice(0, 4).map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  {getTransactionIcon(transaction.type)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{formatDate(transaction.timestamp)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  transaction.type === 'received' ? 'text-green-600' : 'text-gray-900'
                }`}>
                  {transaction.type === 'received' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </p>
                {transaction.discount && (
                  <p className="text-sm text-green-600">Saved: ${transaction.discount}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};