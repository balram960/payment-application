import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { mockShops, mockUser } from '../../data/mockData';
import { 
  MapPin, 
  Navigation, 
  Star, 
  Percent, 
  Phone, 
  Clock,
  Filter,
  Search,
  Map
} from 'lucide-react';

interface NearbyScreenProps {
  onTabChange: (tab: string) => void;
}

export const NearbyScreen: React.FC<NearbyScreenProps> = ({ onTabChange }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const categories = ['all', 'Grocery', 'Electronics', 'Clothing', 'Restaurant'];

  const filteredShops = mockShops.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         shop.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || shop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDistance = (distance: number) => {
    return distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`;
  };

  const getDiscountColor = (discount: number) => {
    if (discount >= 25) return 'text-red-600 bg-red-100';
    if (discount >= 15) return 'text-orange-600 bg-orange-100';
    return 'text-green-600 bg-green-100';
  };

  const calculateUserSavings = (baseDiscount: number) => {
    const classMultiplier = mockUser.userClass === 'low' ? 1.5 : mockUser.userClass === 'middle' ? 1.2 : 1;
    return Math.round(baseDiscount * classMultiplier);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Nearby Deals</h1>
        <p className="text-gray-600">Find exclusive discounts around you</p>
      </div>

      {/* Location Banner */}
      <Card gradient className="p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">New York, NY</h3>
            <p className="text-sm text-gray-600">Showing deals within 5km radius</p>
          </div>
          <div className="ml-auto">
            <Button variant="outline" size="sm">
              <Navigation className="w-4 h-4 mr-1" />
              Update Location
            </Button>
          </div>
        </div>
      </Card>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search shops and deals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-purple-100'
                }`}
              >
                {category === 'all' ? 'All' : category}
              </button>
            ))}
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'map' ? 'bg-purple-100 text-purple-600' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Map className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Shops List */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {filteredShops.map((shop) => {
            const userDiscount = calculateUserSavings(shop.discount);
            return (
              <Card key={shop.id} hover className="overflow-hidden">
                <div className="flex">
                  <img 
                    src={shop.image} 
                    alt={shop.name}
                    className="w-24 h-24 object-cover"
                  />
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{shop.name}</h3>
                        <p className="text-sm text-gray-600">{shop.category}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-sm font-bold ${getDiscountColor(userDiscount)}`}>
                        {userDiscount}% OFF
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{shop.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {formatDistance(shop.distance)}
                        </span>
                        <span className="flex items-center">
                          <Star className="w-3 h-3 mr-1 text-yellow-500" />
                          {shop.rating}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          Open
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Navigation className="w-4 h-4 mr-1" />
                          Directions
                        </Button>
                        <Button size="sm">
                          Use Discount
                        </Button>
                      </div>
                    </div>

                    {/* Special Offer Badge */}
                    {userDiscount > shop.discount && (
                      <div className="mt-2">
                        <span className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                          <Percent className="w-3 h-3 mr-1" />
                          Extra {userDiscount - shop.discount}% off for {mockUser.userClass} class
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Map View Placeholder */}
      {viewMode === 'map' && (
        <Card className="p-8 text-center">
          <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
            <div className="text-center">
              <Map className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive Map</h3>
              <p className="text-gray-600">Map view showing nearby shops with real-time deals</p>
            </div>
          </div>
          <Button onClick={() => setViewMode('list')}>
            Back to List View
          </Button>
        </Card>
      )}

      {/* No Results */}
      {filteredShops.length === 0 && viewMode === 'list' && (
        <Card className="p-8 text-center">
          <MapPin className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No shops found</h3>
          <p className="text-gray-600">Try adjusting your search or category filter</p>
        </Card>
      )}

      {/* Location Benefits */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <Navigation className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">🎯 Location-Based Benefits</h3>
            <p className="text-sm text-gray-700 mb-3">
              As a {mockUser.userClass} class user, you get enhanced discounts at participating nearby stores. 
              The closer you are, the better the deals!
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-3 rounded-lg">
                <p className="font-medium text-green-600">Extra Savings</p>
                <p className="text-gray-600">Up to +{mockUser.userClass === 'low' ? '50' : '20'}% more discount</p>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <p className="font-medium text-blue-600">Exclusive Access</p>
                <p className="text-gray-600">Member-only deals</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};