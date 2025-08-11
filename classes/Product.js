import mongoose from 'mongoose';

class Product {
  constructor() {
    this.schema = new mongoose.Schema({
      title: { type: String, required: true },
      slug: { type: String, required: true, unique: true },
      desc: { type: String, required: true },
      img: { type: String, required: true },
      category: { type: String, required: true },
      size: { type: String },
      color: { type: String },
      price: { type: Number, required: true },
      availableQty: { type: Number, required: true },
      brand: { type: String, default: 'Maaniweras' },
      rating: { type: Number, default: 0 },
      numReviews: { type: Number, default: 0 },
      isFeatured: { type: Boolean, default: false },
      isActive: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now }
    }, { timestamps: true });

    // Prevent model recompilation error
    mongoose.models = {};
    this.model = mongoose.model("Product", this.schema);
  }

  // Instance method to create a new product
  async createProduct(productData) {
    try {
      const product = new this.model(productData);
      const savedProduct = await product.save();
      return {
        success: true,
        product: savedProduct
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to get all products
  async getAllProducts(filters = {}) {
    try {
      const query = { isActive: true };
      
      // Apply filters
      if (filters.category) {
        query.category = filters.category;
      }
      if (filters.brand) {
        query.brand = filters.brand;
      }
      if (filters.minPrice || filters.maxPrice) {
        query.price = {};
        if (filters.minPrice) query.price.$gte = filters.minPrice;
        if (filters.maxPrice) query.price.$lte = filters.maxPrice;
      }
      if (filters.search) {
        query.$or = [
          { title: { $regex: filters.search, $options: 'i' } },
          { desc: { $regex: filters.search, $options: 'i' } }
        ];
      }

      const products = await this.model.find(query);
      return {
        success: true,
        products,
        count: products.length
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to get product by ID
  async getProductById(productId) {
    try {
      const product = await this.model.findById(productId);
      if (!product) {
        return {
          success: false,
          error: 'Product not found'
        };
      }
      return {
        success: true,
        product
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to get product by slug
  async getProductBySlug(slug) {
    try {
      const product = await this.model.findOne({ slug, isActive: true });
      if (!product) {
        return {
          success: false,
          error: 'Product not found'
        };
      }
      return {
        success: true,
        product
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to update product
  async updateProduct(productId, updateData) {
    try {
      const product = await this.model.findByIdAndUpdate(
        productId,
        { ...updateData, updatedAt: Date.now() },
        { new: true }
      );

      if (!product) {
        return {
          success: false,
          error: 'Product not found'
        };
      }

      return {
        success: true,
        product
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to delete product
  async deleteProduct(productId) {
    try {
      const product = await this.model.findByIdAndDelete(productId);
      if (!product) {
        return {
          success: false,
          error: 'Product not found'
        };
      }
      return {
        success: true,
        message: 'Product deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to get featured products
  async getFeaturedProducts(limit = 8) {
    try {
      const products = await this.model.find({ 
        isFeatured: true, 
        isActive: true 
      }).limit(limit);
      
      return {
        success: true,
        products
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to get products by category
  async getProductsByCategory(category, limit = 20) {
    try {
      const products = await this.model.find({ 
        category, 
        isActive: true 
      }).limit(limit);
      
      return {
        success: true,
        products
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to search products
  async searchProducts(searchTerm, limit = 20) {
    try {
      const products = await this.model.find({
        $or: [
          { title: { $regex: searchTerm, $options: 'i' } },
          { desc: { $regex: searchTerm, $options: 'i' } },
          { category: { $regex: searchTerm, $options: 'i' } }
        ],
        isActive: true
      }).limit(limit);
      
      return {
        success: true,
        products
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to update product stock
  async updateStock(productId, quantity) {
    try {
      const product = await this.model.findById(productId);
      if (!product) {
        return {
          success: false,
          error: 'Product not found'
        };
      }

      if (product.availableQty < quantity) {
        return {
          success: false,
          error: 'Insufficient stock'
        };
      }

      product.availableQty -= quantity;
      await product.save();

      return {
        success: true,
        product
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Static method to generate slug from title
  static generateSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');
  }
}

export default Product; 