const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Types for API responses
interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: {
      id: string;
      name: string;
      email: string;
      createdAt: string;
    };
    token: string;
  };
}

interface UserResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      name: string;
      email: string;
      subscriptions: any[];
      createdAt: string;
    };
  };
}

interface SubscriptionResponse {
  success: boolean;
  data: any[];
  count?: number;
  message?: string;
}

interface StatsResponse {
  success: boolean;
  data: {
    monthlyTotal: number;
    yearlyTotal: number;
    activeSubscriptions: number;
    nextRenewal: string | null;
    categoryBreakdown: Array<{
      category: string;
      monthlyTotal: number;
      count: number;
    }>;
  };
}

// API service class
class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication endpoints
  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response;
  }

  async getCurrentUser(): Promise<UserResponse> {
    return this.request('/api/auth/me');
  }

  // Subscription endpoints
  async getSubscriptions(): Promise<SubscriptionResponse> {
    return this.request('/api/subscriptions');
  }

  async addSubscription(subscription: any): Promise<SubscriptionResponse> {
    return this.request('/api/subscriptions', {
      method: 'POST',
      body: JSON.stringify(subscription),
    });
  }

  async updateSubscription(id: string, subscription: any): Promise<SubscriptionResponse> {
    return this.request(`/api/subscriptions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(subscription),
    });
  }

  async deleteSubscription(id: string): Promise<SubscriptionResponse> {
    return this.request(`/api/subscriptions/${id}`, {
      method: 'DELETE',
    });
  }

  async getStats(): Promise<StatsResponse> {
    return this.request('/api/subscriptions/stats');
  }

  // Health check
  async healthCheck(): Promise<{ success: boolean; message: string }> {
    return this.request('/health');
  }
}

export const apiService = new ApiService();
export default apiService;
