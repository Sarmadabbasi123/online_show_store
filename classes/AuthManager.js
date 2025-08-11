import { useState, useEffect } from 'react';

class AuthManager {
  constructor() {
    this.user = null;
    this.isAuthenticated = false;
    this.token = null;
    this.loadFromStorage();
  }

  // Load authentication data from localStorage
  loadFromStorage() {
    try {
      if (typeof window !== 'undefined') {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        
        if (storedUser && storedToken) {
          this.user = JSON.parse(storedUser);
          this.token = storedToken;
          this.isAuthenticated = true;
        }
      }
    } catch (error) {
      console.error('Error loading auth from storage:', error);
      this.clearAuth();
    }
  }

  // Save authentication data to localStorage
  saveToStorage() {
    try {
      if (typeof window !== 'undefined') {
        if (this.user && this.token) {
          localStorage.setItem('user', JSON.stringify(this.user));
          localStorage.setItem('token', this.token);
        } else {
          this.clearStorage();
        }
      }
    } catch (error) {
      console.error('Error saving auth to storage:', error);
    }
  }

  // Clear localStorage
  clearStorage() {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }

  // Set authentication data
  setAuth(user, token) {
    this.user = user;
    this.token = token;
    this.isAuthenticated = true;
    this.saveToStorage();
  }

  // Clear authentication data
  clearAuth() {
    this.user = null;
    this.token = null;
    this.isAuthenticated = false;
    this.clearStorage();
  }

  // Get current user
  getCurrentUser() {
    return this.user;
  }

  // Check if user is authenticated
  isUserAuthenticated() {
    return this.isAuthenticated && this.user !== null;
  }

  // Get authentication token
  getToken() {
    return this.token;
  }

  // Update user data
  updateUser(userData) {
    this.user = { ...this.user, ...userData };
    this.saveToStorage();
  }

  // Check if user is admin
  isAdmin() {
    return this.user && this.user.isAdmin === true;
  }

  // Logout user
  logout() {
    this.clearAuth();
  }

  // Validate token (basic validation)
  validateToken() {
    if (!this.token) {
      return false;
    }
    
    // You can add more token validation logic here
    // For now, we'll just check if token exists
    return true;
  }
}

// React Hook for Authentication
export const useAuth = () => {
  const [authManager] = useState(() => new AuthManager());
  const [authState, setAuthState] = useState({
    user: authManager.getCurrentUser(),
    isAuthenticated: authManager.isUserAuthenticated(),
    isLoading: false
  });

  // Update auth state
  const updateAuthState = () => {
    setAuthState({
      user: authManager.getCurrentUser(),
      isAuthenticated: authManager.isUserAuthenticated(),
      isLoading: false
    });
  };

  // Login function
  const login = async (email, password) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        authManager.setAuth(data.user, data.token);
        updateAuthState();
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  };

  // Register function
  const register = async (userData) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.success) {
        authManager.setAuth(data.user, data.token);
        updateAuthState();
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' };
    } finally {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  };

  // Logout function
  const logout = () => {
    authManager.logout();
    updateAuthState();
  };

  // Update user profile
  const updateProfile = async (userData) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      const response = await fetch('/api/auth/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authManager.getToken()}`,
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.success) {
        authManager.updateUser(data.user);
        updateAuthState();
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Profile update failed. Please try again.' };
    } finally {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  };

  return {
    ...authState,
    login,
    register,
    logout,
    updateProfile,
    isAdmin: authManager.isAdmin(),
    getToken: authManager.getToken,
    validateToken: authManager.validateToken
  };
};

export default AuthManager; 