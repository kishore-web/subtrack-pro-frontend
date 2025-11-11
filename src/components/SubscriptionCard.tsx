import { motion } from 'framer-motion';
import { Edit2, Trash2, Calendar, DollarSign } from 'lucide-react';
import { Subscription } from '../types/subscription';
import { calculateDaysUntilRenewal, getRenewalStatusColor, formatCurrency } from '../utils/helpers';
import { CATEGORY_ICONS } from '../utils/constants';

interface SubscriptionCardProps {
  subscription: Subscription;
  onEdit: (subscription: Subscription) => void;
  onDelete: (id: string) => void;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  subscription,
  onEdit,
  onDelete
}) => {
  const daysUntilRenewal = calculateDaysUntilRenewal(subscription.renewalDate);
  const statusColor = getRenewalStatusColor(daysUntilRenewal);
  const categoryIcon = CATEGORY_ICONS[subscription.category];

  // Convert currency code to symbol
  const getCurrencySymbol = (currency: string) => {
    switch (currency) {
      case 'INR': return '₹';
      case 'USD': return '$';
      case 'EUR': return '€';
      default: return currency;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className="glass-card glass-card-hover p-6 relative"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ backgroundColor: `${subscription.category === 'Entertainment' ? '#ef4444' : 
                                               subscription.category === 'Productivity' ? '#3b82f6' :
                                               subscription.category === 'Tools' ? '#8b5cf6' :
                                               subscription.category === 'Education' ? '#f59e0b' :
                                               subscription.category === 'Health & Fitness' ? '#10b981' :
                                               subscription.category === 'Music' ? '#ec4899' :
                                               subscription.category === 'News' ? '#6366f1' :
                                               subscription.category === 'Gaming' ? '#f97316' : '#6b7280'}20` }}
          >
            {categoryIcon}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-lg">
              {subscription.serviceName}
            </h3>
            <p className="text-sm text-gray-600">{subscription.category}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(subscription)}
            className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(subscription._id)}
            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-600">
            <DollarSign size={18} />
            <span className="text-sm">Price</span>
          </div>
          <span className="font-semibold text-gray-800">
            {formatCurrency(subscription.price, getCurrencySymbol(subscription.currency))}/{subscription.billingCycle === 'Monthly' ? 'mo' : 'yr'}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar size={18} />
            <span className="text-sm">Next renewal</span>
          </div>
          <div className="text-right">
            <p className="font-medium text-gray-800 text-sm">
              {new Date(subscription.renewalDate).toLocaleDateString()}
            </p>
            <p className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${statusColor}`}>
              {subscription.status === 'Expired' ? 'Expired' :
               subscription.status === 'Due Soon' ? 'Due Soon' :
               daysUntilRenewal === 0 ? 'Due today' :
               daysUntilRenewal === 1 ? 'Due tomorrow' :
               `In ${daysUntilRenewal} days`}
            </p>
          </div>
        </div>
      </div>

      {subscription.status === 'Expired' && (
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
            Expired
          </span>
        </div>
      )}
    </motion.div>
  );
};
