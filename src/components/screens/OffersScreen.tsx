import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { mockUser, mockDiscountOffers } from '../../data/mockData';
import { Tag, Clock, ShoppingBag, Percent, Filter, Star, MapPin } from 'lucide-react';

interface OffersScreenProps {
  onTabChange: (tab: string) => void;
}

export const OffersScreen: React.FC<OffersScreenProps> = ({ onTabChange }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Offers', count: mockDiscountOffers.length },
    { id: 'Electronics', label: 'Electronics', count: 1 },
    { id: 'Grocery', label: 'Grocery', count: 1 },
    { id: 'Fashion', label: 'Fashion', count: 1 }
  ];

  const eligibleOffers = mockDiscountOffers.filter(offer => 
    offer.userClassEligible.includes(mockUser.userClass)
  );

  const filteredOffers = selectedCategory === 'all' 
    ? eligibleOffers 
    : eligibleOffers.filter(offer => offer.category === selectedCategory);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const getUserClassBadge = (userClass: string) => {
    const colors = {
      premium: 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white',
      middle: 'bg-gradient-to-r from-blue-400 to-blue-600 text-white',
      low: 'bg-gradient-to-r from-green-400 to-green-600 text-white'
    };
    return colors[userClass as keyof typeof colors] || colors.middle;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Smart Offers</h1>
        <p className="text-gray-600">Personalized discounts based on your profile</p>
      </div>

      {/* User Class Badge */}
      <Card gradient className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getUserClassBadge(mockUser.userClass)}`}>
                {mockUser.userClass.charAt(0).toUpperCase() + mockUser.userClass.slice(1)} Class
              </span>
            </div>
            <p className="text-sm text-gray-600">You have access to exclusive {mockUser.userClass} class discounts</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-green-600">Total Saved</p>
            <p className="text-2xl font-bold text-green-600">${mockUser.totalSavings}</p>
          </div>
        </div>
      </Card>

      {/* Category Filter */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-purple-100'
            }`}
          >
            {category.label} ({category.count})
          </button>
        ))}
      </div>

      {/* Offers Grid */}
      <div className="space-y-4">
        {filteredOffers.map((offer) => (
          <Card key={offer.id} hover className="overflow-hidden">
            <div className="flex">
              <img 
                src={offer.image} 
                alt={offer.title}
                className="w-24 h-24 object-cover"
              />
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{offer.title}</h3>
                  <div className="flex items-center space-x-1 bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm font-bold">
                    <Percent className="w-3 h-3" />
                    <span>{offer.discount}% OFF</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{offer.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span className="flex items-center">
                      <ShoppingBag className="w-3 h-3 mr-1" />
                      Min: ${offer.minPurchase}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Until {formatDate(offer.validUntil)}
                    </span>
                  </div>
                  <Button size="sm">
                    Use Offer
                  </Button>
                </div>

                {/* Eligible Badge */}
                <div className="mt-2">
                  <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    <Tag className="w-3 h-3 mr-1" />
                    Available for {mockUser.userClass} class
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredOffers.length === 0 && (
        <Card className="p-8 text-center">
          <Tag className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No offers available</h3>
          <p className="text-gray-600">Check back later for new personalized offers</p>
        </Card>
      )}

      {/* Savings Tips */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <Star className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">💡 Smart Savings Tip</h3>
            <p className="text-sm text-gray-700">
              As a {mockUser.userClass} class user, you can save up to 40% more by using our nearby shop 
              recommendations. Check the "Nearby" tab to find local deals!
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-3"
              onClick={() => onTabChange('nearby')}
            >
              <MapPin className="w-4 h-4 mr-1" />
              Find Nearby Deals
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};