import { User, Transaction, GamingReward, Shop, DiscountOffer } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  phone: '+1 234 567 8900',
  balance: 2847.50,
  userClass: 'middle',
  gamingPoints: 1250,
  totalSavings: 342.80,
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
};

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'received',
    amount: 500,
    description: 'Payment from Sarah Wilson',
    timestamp: new Date('2024-01-15T10:30:00'),
    status: 'completed',
    recipient: 'Sarah Wilson'
  },
  {
    id: '2',
    type: 'discount_purchase',
    amount: 89.99,
    description: 'Grocery Shopping - FreshMart',
    timestamp: new Date('2024-01-14T16:45:00'),
    status: 'completed',
    discount: 15.50
  },
  {
    id: '3',
    type: 'topup',
    amount: 50,
    description: 'Gaming Wallet Top-up',
    timestamp: new Date('2024-01-13T12:20:00'),
    status: 'completed'
  },
  {
    id: '4',
    type: 'bill',
    amount: 125.30,
    description: 'Electricity Bill',
    timestamp: new Date('2024-01-12T09:15:00'),
    status: 'completed'
  }
];

export const mockGamingRewards: GamingReward[] = [
  {
    id: '1',
    title: 'Steam $25 Gift Card',
    description: 'Get $25 credit for Steam gaming platform',
    pointsRequired: 500,
    code: 'STEAM25-ABC123',
    gameType: 'PC Gaming',
    expiresAt: new Date('2024-02-15'),
    claimed: false
  },
  {
    id: '2',
    title: 'PlayStation Store $10',
    description: 'PlayStation Store credit for games',
    pointsRequired: 200,
    code: 'PS10-XYZ789',
    gameType: 'PlayStation',
    expiresAt: new Date('2024-02-10'),
    claimed: false
  },
  {
    id: '3',
    title: 'Mobile Game Gems - 1000',
    description: 'Premium gems for popular mobile games',
    pointsRequired: 150,
    code: 'GEMS1K-DEF456',
    gameType: 'Mobile',
    expiresAt: new Date('2024-01-30'),
    claimed: true
  }
];

export const mockShops: Shop[] = [
  {
    id: '1',
    name: 'FreshMart Grocery',
    category: 'Grocery',
    distance: 0.3,
    rating: 4.5,
    discount: 15,
    description: 'Fresh groceries with exclusive app discounts',
    image: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=400',
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: '2',
    name: 'TechHub Electronics',
    category: 'Electronics',
    distance: 0.7,
    rating: 4.8,
    discount: 25,
    description: 'Latest gadgets with amazing deals',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400',
    coordinates: { lat: 40.7580, lng: -73.9855 }
  },
  {
    id: '3',
    name: 'Fashion Forward',
    category: 'Clothing',
    distance: 1.2,
    rating: 4.3,
    discount: 20,
    description: 'Trendy clothes at unbeatable prices',
    image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=400',
    coordinates: { lat: 40.7489, lng: -73.9680 }
  }
];

export const mockDiscountOffers: DiscountOffer[] = [
  {
    id: '1',
    title: '30% Off Electronics',
    description: 'Special discount on all electronic items',
    discount: 30,
    category: 'Electronics',
    validUntil: new Date('2024-02-15'),
    minPurchase: 100,
    userClassEligible: ['middle', 'low'],
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '2',
    title: '25% Off Groceries',
    description: 'Save on your weekly grocery shopping',
    discount: 25,
    category: 'Grocery',
    validUntil: new Date('2024-01-25'),
    minPurchase: 50,
    userClassEligible: ['low'],
    image: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '3',
    title: '40% Off Fashion',
    description: 'Exclusive clothing discounts for app users',
    discount: 40,
    category: 'Fashion',
    validUntil: new Date('2024-02-01'),
    minPurchase: 75,
    userClassEligible: ['middle', 'low'],
    image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];