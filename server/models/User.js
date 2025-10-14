import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    sparse: true,
    lowercase: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    sparse: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  friendCode: {
    type: String,
    unique: true,
    required: false
  },
  avatar: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: 'Hey there! I am using SecureChat'
  },
  friends: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  publicKey: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Generate unique friend code before validation
userSchema.pre('validate', function(next) {
  if (!this.friendCode) {
    this.friendCode = `SID-${nanoid(6).toUpperCase()}`;
  }
  next();
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);
