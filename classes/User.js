import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

class User {
  constructor() {
    this.schema = new mongoose.Schema({
      name: { type: String, required: true },
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      address: { type: String, default: '' },
      postalCode: { type: String, default: '' },
      isAdmin: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now }
    }, { timestamps: true });

    // Prevent model recompilation error
    mongoose.models = {};
    this.model = mongoose.model("User", this.schema);
  }

  // Static method to hash password
  static async hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  // Static method to compare password
  static async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  // Instance method to create a new user
  async createUser(userData) {
    try {
      const { name, email, password, address, postalCode } = userData;
      
      // Check if user already exists
      const existingUser = await this.model.findOne({ email });
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Hash the password
      const hashedPassword = await User.hashPassword(password);

      // Create new user
      const user = new this.model({
        name,
        email,
        password: hashedPassword,
        address: address || '',
        postalCode: postalCode || ''
      });

      const savedUser = await user.save();
      return {
        success: true,
        user: {
          id: savedUser._id,
          name: savedUser.name,
          email: savedUser.email,
          address: savedUser.address,
          postalCode: savedUser.postalCode,
          isAdmin: savedUser.isAdmin
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to authenticate user
  async authenticateUser(email, password) {
    try {
      const user = await this.model.findOne({ email });
      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      const isPasswordValid = await User.comparePassword(password, user.password);
      if (!isPasswordValid) {
        return {
          success: false,
          error: 'Invalid password'
        };
      }

      return {
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          address: user.address,
          postalCode: user.postalCode,
          isAdmin: user.isAdmin
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to get user by ID
  async getUserById(userId) {
    try {
      const user = await this.model.findById(userId).select('-password');
      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }
      return {
        success: true,
        user
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Instance method to update user profile
  async updateUser(userId, updateData) {
    try {
      const user = await this.model.findByIdAndUpdate(
        userId,
        { ...updateData, updatedAt: Date.now() },
        { new: true }
      ).select('-password');

      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      return {
        success: true,
        user
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default User; 