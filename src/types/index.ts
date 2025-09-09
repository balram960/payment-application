export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  userClass: 'premium' | 'middle' | 'low';
  gamingPoints: number;
  totalSavings: number;
  avatar: string;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'bill' | 'topup' | 'discount_purchase';
  amount: number;
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
  recipient?: string;
  discount?: number;
}

export interface GamingReward {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  code: string;
  gameType: string;
  expiresAt: Date;
  claimed: boolean;
}

export interface Shop {
  id: string;
  name: string;
  category: string;
  distance: number;
  rating: number;
  discount: number;
  description: string;
  image: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface DiscountOffer {
  id: string;
  title: string;
  description: string;
  discount: number;
  category: string;
  validUntil: Date;
  minPurchase: number;
  userClassEligible: string[];
  image: string;
}