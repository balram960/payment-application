import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Send, ArrowLeftRight, QrCode, CreditCard, Plus, Smartphone, Zap, Wifi } from 'lucide-react';

interface PaymentScreenProps {
  onTabChange: (tab: string) => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({ onTabChange }) => {
  const [activeAction, setActiveAction] = useState<string>('send');
  const [amount, setAmount] = useState<string>('');
  const [recipient, setRecipient] = useState<string>('');

  const paymentMethods = [
    { id: 'send', icon: Send, title: 'Send Money', description: 'Transfer to contacts' },
    { id: 'request', icon: ArrowLeftRight, title: 'Request Money', description: 'Request payment' },
    { id: 'qr', icon: QrCode, title: 'QR Pay', description: 'Scan & pay instantly' },
    { id: 'bills', icon: CreditCard, title: 'Pay Bills', description: 'Utility & services' }
  ];

  const quickAmounts = [25, 50, 100, 200, 500];

  const billCategories = [
    { icon: Zap, title: 'Electricity', color: 'text-yellow-600' },
    { icon: Wifi, title: 'Internet', color: 'text-blue-600' },
    { icon: Smartphone, title: 'Mobile', color: 'text-green-600' },
    { icon: CreditCard, title: 'Credit Card', color: 'text-purple-600' }
  ];

  const recentContacts = [
    { id: '1', name: 'Sarah Wilson', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', phone: '+1 555 0123' },
    { id: '2', name: 'Mike Chen', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100', phone: '+1 555 0124' },
    { id: '3', name: 'Emma Davis', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', phone: '+1 555 0125' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <p className="text-gray-600">Send, receive & pay bills instantly</p>
      </div>

      {/* Payment Methods */}
      <div className="grid grid-cols-2 gap-4">
        {paymentMethods.map((method) => (
          <Card
            key={method.id}
            hover
            className={`p-4 cursor-pointer transition-all duration-200 ${
              activeAction === method.id ? 'ring-2 ring-purple-500 bg-purple-50' : ''
            }`}
            onClick={() => setActiveAction(method.id)}
          >
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">{method.title}</h3>
              <p className="text-sm text-gray-600">{method.description}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Action Content */}
      {activeAction === 'send' && (
        <Card className="p-6 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Send Money</h3>
          
          {/* Amount Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-3 text-2xl font-bold border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            {/* Quick Amounts */}
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  onClick={() => setAmount(quickAmount.toString())}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-purple-100 hover:text-purple-700 transition-colors"
                >
                  ${quickAmount}
                </button>
              ))}
            </div>
          </div>

          {/* Recipient */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Send To</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Phone number or email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          {/* Recent Contacts */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Recent Contacts</h4>
            <div className="flex space-x-4">
              {recentContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setRecipient(contact.phone)}
                  className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-gray-50"
                >
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="text-xs text-gray-600">{contact.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <Button className="w-full" size="lg">
            Send ${amount || '0.00'}
          </Button>
        </Card>
      )}

      {activeAction === 'bills' && (
        <Card className="p-6 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Pay Bills</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {billCategories.map((category, index) => (
              <Card key={index} hover className="p-4 text-center">
                <category.icon className={`w-8 h-8 mx-auto mb-2 ${category.color}`} />
                <h4 className="font-medium text-gray-900">{category.title}</h4>
              </Card>
            ))}
          </div>

          {/* Recent Bills */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Recent Bills</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium">Electricity Bill</p>
                    <p className="text-sm text-gray-600">Due: Jan 25, 2024</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">$125.30</p>
                  <Button size="sm" className="mt-1">Pay Now</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};