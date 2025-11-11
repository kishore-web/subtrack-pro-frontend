export interface Subscription {
  _id: string; // Changed from id to _id to match MongoDB
  userId: string;
  serviceName: string;
  category: Category;
  price: number;
  currency: Currency;
  renewalDate: string;
  billingCycle: BillingCycle;
  status: 'Active' | 'Expired' | 'Due Soon';
  createdAt: string;
  updatedAt: string;
  __v?: number; // MongoDB version key
}

export interface SubscriptionInput {
  serviceName: string;
  category: Category;
  price: number;
  currency: Currency;
  renewalDate: string;
  billingCycle: BillingCycle;
}

export type Category = 
  | 'Entertainment'
  | 'Productivity'
  | 'Tools'
  | 'Education'
  | 'Health & Fitness'
  | 'Music'
  | 'News'
  | 'Gaming'
  | 'Other';

export type Currency = 'INR' | 'USD' | 'EUR';

export type BillingCycle = 'Monthly' | 'Yearly';

export interface CategoryData {
  name: string;
  value: number;
  count: number;
  color: string;
}
