import Cart from './Cart';
import AuthManager from './AuthManager';

class Store {
  constructor() {
    this.cart = new Cart();
    this.auth = new AuthManager();
    this.products = [];
    this.categories = [];
    this.isLoading = false;
    this.error = null;
  }

  // Initialize the store
  async initialize() {
    try {
      this.isLoading = true;
      this.error = null;
      
      // Load cart from storage
      this.cart.loadFromStorage();
      
      // Load auth from storage
      this.auth.loadFromStorage();
      
      // Load initial data
      await this.loadProducts();
      await this.loadCategories();
      
      this.isLoading = false;
    } catch (error) {
      this.error = error.message;
      this.isLoading = false;
    }
  }

  // Load products from API
  async loadProducts(filters = {}) {
    try {
      const response = await fetch('/api/getProducts');
      const data = await response.json();
      
      if (data.success) {
        this.products = data.products;
        return { success: true, products: data.products };
      } else {
        throw new Error(data.error || 'Failed to load products');
      }
    } catch (error) {
      this.error = error.message;
      return { success: false, error: error.message };
    }
  }

  // Load categories
  async loadCategories() {
    try {
      // Extract unique categories from products
      const categories = [...new Set(this.products.map(product => product.category))];
      this.categories = categories;
      return { success: true, categories };
    } catch (error) {
      this.error = error.message;
      return { success: false, error: error.message };
    }
  }

  // Search products
  async searchProducts(query) {
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      
      if (data.success) {
        return { success: true, products: data.products };
      } else {
        throw new Error(data.error || 'Search failed');
      }
    } catch (error) {
      this.error = error.message;
      return { success: false, error: error.message };
    }
  }

  // Get product by ID
  async getProductById(productId) {
    try {
      const response = await fetch(`/api/product/${productId}`);
      const data = await response.json();
      
      if (data.success) {
        return { success: true, product: data.product };
      } else {
        throw new Error(data.error || 'Product not found');
      }
    } catch (error) {
      this.error = error.message;
      return { success: false, error: error.message };
    }
  }

  // Get products by category
  async getProductsByCategory(category) {
    try {
      const filteredProducts = this.products.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
      return { success: true, products: filteredProducts };
    } catch (error) {
      this.error = error.message;
      return { success: false, error: error.message };
    }
  }

  // Cart operations
  addToCart(itemCode, name, qty, price, size, variant, img, description) {
    return this.cart.addItem(itemCode, name, qty, price, size, variant, img, description);
  }

  removeFromCart(itemCode) {
    return this.cart.removeItem(itemCode);
  }

  updateCartQuantity(itemCode, qty) {
    return this.cart.updateQuantity(itemCode, qty);
  }

  clearCart() {
    return this.cart.clear();
  }

  getCartSummary() {
    return this.cart.getCartSummary();
  }

  // Auth operations
  async login(email, password) {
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
        this.auth.setAuth(data.user, data.token);
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' };
    }
  }

  async register(userData) {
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
        this.auth.setAuth(data.user, data.token);
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  }

  logout() {
    this.auth.logout();
  }

  getCurrentUser() {
    return this.auth.getCurrentUser();
  }

  isAuthenticated() {
    return this.auth.isUserAuthenticated();
  }

  // Get store state
  getState() {
    return {
      cart: this.cart.getCartSummary(),
      auth: {
        user: this.auth.getCurrentUser(),
        isAuthenticated: this.auth.isUserAuthenticated(),
        isAdmin: this.auth.isAdmin()
      },
      products: this.products,
      categories: this.categories,
      isLoading: this.isLoading,
      error: this.error
    };
  }

  // Clear error
  clearError() {
    this.error = null;
  }

  // Set loading state
  setLoading(loading) {
    this.isLoading = loading;
  }
}

export default Store; 