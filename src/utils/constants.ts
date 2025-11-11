import { Category } from '../types/subscription';

export const CATEGORY_COLORS: Record<Category, string> = {
  'Entertainment': '#ef4444',
  'Productivity': '#3b82f6',
  'Tools': '#8b5cf6',
  'Education': '#f59e0b',
  'Health & Fitness': '#10b981',
  'Music': '#ec4899',
  'News': '#6366f1',
  'Gaming': '#f97316',
  'Other': '#6b7280'
};

export const CATEGORY_ICONS: Record<Category, string> = {
  'Entertainment': '🎬',
  'Productivity': '💼',
  'Tools': '🔧',
  'Education': '📚',
  'Health & Fitness': '💪',
  'Music': '🎵',
  'News': '📰',
  'Gaming': '🎮',
  'Other': '📦'
};

export const DEMO_SUBSCRIPTIONS = [
  {
    id: '1',
    serviceName: 'Netflix',
    category: 'Entertainment' as Category,
    price: 649,
    currency: '₹' as const,
    renewalDate: '2024-12-15',
    billingCycle: 'Monthly' as const,
    isActive: true,
    color: '#ef4444'
  },
  {
    id: '2',
    serviceName: 'Spotify',
    category: 'Music' as Category,
    price: 119,
    currency: '₹' as const,
    renewalDate: '2024-12-20',
    billingCycle: 'Monthly' as const,
    isActive: true,
    color: '#ec4899'
  },
  {
    id: '3',
    serviceName: 'ChatGPT Plus',
    category: 'Productivity' as Category,
    price: 1999,
    currency: '₹' as const,
    renewalDate: '2024-12-25',
    billingCycle: 'Monthly' as const,
    isActive: true,
    color: '#3b82f6'
  },
  {
    id: '4',
    serviceName: 'Canva Pro',
    category: 'Tools' as Category,
    price: 499,
    currency: '₹' as const,
    renewalDate: '2024-12-10',
    billingCycle: 'Monthly' as const,
    isActive: true,
    color: '#8b5cf6'
  },
  {
    id: '5',
    serviceName: 'Coursera Plus',
    category: 'Education' as Category,
    price: 3999,
    currency: '₹' as const,
    renewalDate: '2024-12-30',
    billingCycle: 'Yearly' as const,
    isActive: true,
    color: '#f59e0b'
  }
];
