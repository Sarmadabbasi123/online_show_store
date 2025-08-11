class Cart {
  constructor() {
    this.items = {};
    this.subTotal = 0;
    this.loadFromStorage();
  }

  // Load cart from localStorage
  loadFromStorage() {
    try {
      if (typeof window !== 'undefined' && localStorage.getItem("cart")) {
        this.items = JSON.parse(localStorage.getItem("cart"));
        this.calculateSubTotal();
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      this.clear();
    }
  }

  // Save cart to localStorage
  saveToStorage() {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem("cart", JSON.stringify(this.items));
        localStorage.setItem("SubTotal", this.subTotal);
      }
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }

  // Calculate subtotal
  calculateSubTotal() {
    this.subTotal = 0;
    const keys = Object.keys(this.items);
    
    for (let i = 0; i < keys.length; i++) {
      const item = this.items[keys[i]];
      this.subTotal += item.price * item.qty;
    }
    
    return this.subTotal;
  }

  // Add item to cart
  addItem(itemCode, name, qty, price, size, variant, img, description) {
    if (itemCode in this.items) {
      this.items[itemCode].qty += qty;
    } else {
      this.items[itemCode] = { 
        name, 
        qty, 
        price, 
        size, 
        variant, 
        img, 
        description 
      };
    }
    
    this.calculateSubTotal();
    this.saveToStorage();
    return this.getCartSummary();
  }

  // Remove one quantity from item
  removeOneQuantity(itemCode) {
    if (itemCode in this.items) {
      this.items[itemCode].qty -= 1;
      
      if (this.items[itemCode].qty <= 0) {
        delete this.items[itemCode];
      }
    }
    
    this.calculateSubTotal();
    this.saveToStorage();
    return this.getCartSummary();
  }

  // Add one quantity to item
  addOneQuantity(itemCode) {
    if (itemCode in this.items) {
      this.items[itemCode].qty += 1;
    }
    
    this.calculateSubTotal();
    this.saveToStorage();
    return this.getCartSummary();
  }

  // Remove item completely
  removeItem(itemCode) {
    if (itemCode in this.items) {
      delete this.items[itemCode];
    }
    
    this.calculateSubTotal();
    this.saveToStorage();
    return this.getCartSummary();
  }

  // Clear entire cart
  clear() {
    this.items = {};
    this.subTotal = 0;
    this.saveToStorage();
    return this.getCartSummary();
  }

  // Get cart summary
  getCartSummary() {
    return {
      items: this.items,
      subTotal: this.subTotal,
      itemCount: Object.keys(this.items).length,
      isEmpty: Object.keys(this.items).length === 0
    };
  }

  // Get specific item
  getItem(itemCode) {
    return this.items[itemCode] || null;
  }

  // Check if item exists in cart
  hasItem(itemCode) {
    return itemCode in this.items;
  }

  // Get total quantity of all items
  getTotalQuantity() {
    let total = 0;
    Object.values(this.items).forEach(item => {
      total += item.qty;
    });
    return total;
  }

  // Update item quantity
  updateQuantity(itemCode, newQty) {
    if (itemCode in this.items) {
      if (newQty <= 0) {
        delete this.items[itemCode];
      } else {
        this.items[itemCode].qty = newQty;
      }
      
      this.calculateSubTotal();
      this.saveToStorage();
    }
    
    return this.getCartSummary();
  }
}

export default Cart; 