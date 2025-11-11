import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Login } from './Login';
import { Register } from './Register';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const [isLoginMode, setIsLoginMode] = React.useState(true);

  // Handle auth callback route separately
  if (location.pathname === '/auth/callback') {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (location.pathname === '/login') {
      return <Login onToggleMode={() => setIsLoginMode(false)} />;
    }
    if (location.pathname === '/register') {
      return <Register onToggleMode={() => setIsLoginMode(true)} />;
    }
    // Redirect to login for any other protected route
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If authenticated and trying to access login/register, redirect to dashboard
  if (location.pathname === '/login' || location.pathname === '/register') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
