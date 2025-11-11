import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SubscriptionCard } from './components/SubscriptionCard';
import { AddSubscriptionModal } from './components/AddSubscriptionModal';
import { Charts } from './components/Charts';
import { StatsOverview } from './components/StatsOverview';
import { SearchAndFilter } from './components/SearchAndFilter';
import { AuthCallback } from './components/AuthCallback';
import { Subscription, Category, SubscriptionInput } from './types/subscription';
import apiService from './services/api';

function Dashboard() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isLoading, setIsLoading] = useState(true);

  const loadSubscriptions = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.getSubscriptions();
      if (response.success) {
        setSubscriptions(response.data);
      }
    } catch (error) {
      console.error('Failed to load subscriptions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const handleAddSubscription = async (subscriptionData: SubscriptionInput) => {
    try {
      if (editingSubscription) {
        await apiService.updateSubscription(editingSubscription._id, subscriptionData);
      } else {
        await apiService.addSubscription(subscriptionData);
      }
      await loadSubscriptions();
      setEditingSubscription(null);
    } catch (error) {
      console.error('Failed to save subscription:', error);
    }
  };

  const handleDeleteSubscription = async (id: string) => {
    try {
      await apiService.deleteSubscription(id);
      await loadSubscriptions();
    } catch (error) {
      console.error('Failed to delete subscription:', error);
    }
  };

  const handleEditSubscription = (subscription: Subscription) => {
    setEditingSubscription(subscription);
    setIsModalOpen(true);
  };

  const filteredSubscriptions = subscriptions.filter(subscription => {
    const matchesSearch = subscription.serviceName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || subscription.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryData = () => {
    const categoryMap = new Map();
    
    filteredSubscriptions.forEach(sub => {
      const monthlyAmount = sub.billingCycle === 'Monthly' 
        ? sub.price 
        : sub.price / 12;
      
      const existing = categoryMap.get(sub.category) || { total: 0, count: 0 };
      categoryMap.set(sub.category, {
        total: existing.total + monthlyAmount,
        count: existing.count + 1
      });
    });

    const colors: Record<string, string> = {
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

    return Array.from(categoryMap.entries()).map(([category, data]) => ({
      name: category,
      value: Math.round(data.total),
      count: data.count,
      color: colors[category] || '#6b7280'
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header onAddSubscription={() => {
        setEditingSubscription(null);
        setIsModalOpen(true);
      }} />
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">My Subscriptions</h1>
              <p className="text-gray-600">Track and manage all your recurring expenses</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setEditingSubscription(null);
                setIsModalOpen(true);
              }}
              className="btn-primary"
            >
              Add Subscription
            </motion.button>
          </div>

          <StatsOverview subscriptions={filteredSubscriptions} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <SearchAndFilter
                searchTerm={searchTerm}
                selectedCategory={selectedCategory}
                onSearchChange={setSearchTerm}
                onCategoryChange={setSelectedCategory}
              />

              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading subscriptions...</p>
                </div>
              ) : filteredSubscriptions.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">📊</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No subscriptions found</h3>
                  <p className="text-gray-600 mb-4">
                    {searchTerm || selectedCategory !== 'All'
                      ? 'Try adjusting your filters or search terms'
                      : 'Start by adding your first subscription'}
                  </p>
                  {!searchTerm && selectedCategory === 'All' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setEditingSubscription(null);
                        setIsModalOpen(true);
                      }}
                      className="btn-primary"
                    >
                      Add Your First Subscription
                    </motion.button>
                  )}
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatePresence>
                    {filteredSubscriptions.map((subscription) => (
                      <SubscriptionCard
                        key={subscription._id}
                        subscription={subscription}
                        onEdit={handleEditSubscription}
                        onDelete={handleDeleteSubscription}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            <div>
              <Charts categoryData={getCategoryData()} />
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />

      <AnimatePresence>
        {isModalOpen && (
          <AddSubscriptionModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setEditingSubscription(null);
            }}
            onSubmit={handleAddSubscription}
            editingSubscription={editingSubscription}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={
          <ProtectedRoute>
            <div />
          </ProtectedRoute>
        } />
        <Route path="/register" element={
          <ProtectedRoute>
            <div />
          </ProtectedRoute>
        } />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
