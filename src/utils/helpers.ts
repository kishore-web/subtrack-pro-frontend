import { Subscription, CategoryData, Category } from '../types/subscription';
import { CATEGORY_COLORS } from './constants';

export const calculateDaysUntilRenewal = (renewalDate: string): number => {
  const today = new Date();
  const renewal = new Date(renewalDate);
  const diffTime = renewal.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getRenewalStatus = (days: number): 'expired' | 'due-soon' | 'active' => {
  if (days < 0) return 'expired';
  if (days <= 7) return 'due-soon';
  return 'active';
};

export const getRenewalStatusColor = (days: number): string => {
  const status = getRenewalStatus(days);
  switch (status) {
    case 'expired': return 'text-red-500 bg-red-50 border-red-200';
    case 'due-soon': return 'text-orange-500 bg-orange-50 border-orange-200';
    default: return 'text-green-500 bg-green-50 border-green-200';
  }
};

export const formatCurrency = (amount: number, currency: string): string => {
  return `${currency}${amount.toLocaleString()}`;
};

export const calculateMonthlyTotal = (subscriptions: Subscription[]): number => {
  return subscriptions.reduce((total, sub) => {
    if (!sub.isActive) return total;
    const monthlyAmount = sub.billingCycle === 'Monthly' 
      ? sub.price 
      : sub.price / 12;
    return total + monthlyAmount;
  }, 0);
};

export const calculateYearlyTotal = (subscriptions: Subscription[]): number => {
  return subscriptions.reduce((total, sub) => {
    if (!sub.isActive) return total;
    const yearlyAmount = sub.billingCycle === 'Yearly' 
      ? sub.price 
      : sub.price * 12;
    return total + yearlyAmount;
  }, 0);
};

export const getCategoryData = (subscriptions: Subscription[]): CategoryData[] => {
  const categoryMap = new Map<Category, { total: number; count: number }>();
  
  subscriptions.forEach(sub => {
    if (!sub.isActive) return;
    
    const monthlyAmount = sub.billingCycle === 'Monthly' 
      ? sub.price 
      : sub.price / 12;
    
    const existing = categoryMap.get(sub.category) || { total: 0, count: 0 };
    categoryMap.set(sub.category, {
      total: existing.total + monthlyAmount,
      count: existing.count + 1
    });
  });

  return Array.from(categoryMap.entries()).map(([category, data]) => ({
    name: category,
    value: Math.round(data.total),
    count: data.count,
    color: CATEGORY_COLORS[category]
  }));
};

export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const loadFromLocalStorage = (key: string): any => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
};
