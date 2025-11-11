import { motion } from 'framer-motion';
import { TrendingUp, Calendar, DollarSign, Target } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { Subscription } from '../types/subscription';
import apiService from '../services/api';
import { useState, useEffect } from 'react';

interface StatsOverviewProps {
  subscriptions: Subscription[];
}

interface StatsData {
  monthlyTotal: number;
  yearlyTotal: number;
  activeSubscriptions: number;
  nextRenewal: string | null;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ subscriptions }) => {
  const [stats, setStats] = useState<StatsData>({
    monthlyTotal: 0,
    yearlyTotal: 0,
    activeSubscriptions: 0,
    nextRenewal: null
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, [subscriptions]);

  const loadStats = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
      // Fallback to local calculation
      const activeSubscriptions = subscriptions.filter(sub => sub.status !== 'Expired').length;
      setStats({
        monthlyTotal: subscriptions.reduce((total, sub) => {
          if (sub.status === 'Expired') return total;
          const monthlyAmount = sub.billingCycle === 'Monthly' ? sub.price : sub.price / 12;
          return total + monthlyAmount;
        }, 0),
        yearlyTotal: subscriptions.reduce((total, sub) => {
          if (sub.status === 'Expired') return total;
          const yearlyAmount = sub.billingCycle === 'Yearly' ? sub.price : sub.price * 12;
          return total + yearlyAmount;
        }, 0),
        activeSubscriptions,
        nextRenewal: null
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getNextRenewalText = () => {
    if (!stats.nextRenewal) return 'No upcoming renewals';
    
    const nextRenewalDate = new Date(stats.nextRenewal);
    const today = new Date();
    const diffTime = nextRenewalDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays <= 7) return `In ${diffDays} days`;
    return `In ${diffDays} days`;
  };

  const statsData = [
    {
      label: 'Monthly Total',
      value: isLoading ? '...' : formatCurrency(stats.monthlyTotal, '₹'),
      icon: DollarSign,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Yearly Total',
      value: isLoading ? '...' : formatCurrency(stats.yearlyTotal, '₹'),
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Active Subscriptions',
      value: isLoading ? '...' : `${stats.activeSubscriptions}/${subscriptions.length}`,
      icon: Target,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Next Renewal',
      value: isLoading ? '...' : getNextRenewalText(),
      icon: Calendar,
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card glass-card-hover p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <Icon size={24} className="text-white" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
