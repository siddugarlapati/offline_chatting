import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// Register - Flexible validation, accept anything
router.post('/register', async (req, res) => {
  try {
    const { email, phoneNumber, password, name } = req.body;

    // Minimal validation - just need something
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name is required' });
    }

    if (!password || password.length < 1) {
      return res.status(400).json({ error: 'Password is required' });
    }

    if (!email && !phoneNumber) {
      return res.status(400).json({ error: 'Email or phone number is required' });
    }

    // Check if user exists
    const query = {};
    if (email) query.email = email.toLowerCase().trim();
    if (phoneNumber) query.phoneNumber = phoneNumber.trim();

    const existingUser = await User.findOne({
      $or: [
        email ? { email: query.email } : null,
        phoneNumber ? { phoneNumber: query.phoneNumber } : null
      ].filter(Boolean)
    });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email/phone' });
    }

    // Create user - accept any input
    const user = new User({ 
      email: email ? email.toLowerCase().trim() : undefined,
      phoneNumber: phoneNumber ? phoneNumber.trim() : undefined,
      password, 
      name: name.trim() 
    });
    
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        friendCode: user.friendCode,
        avatar: user.avatar,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: error.message || 'Registration failed' });
  }
});

// Login - Flexible
router.post('/login', async (req, res) => {
  try {
    const { email, phoneNumber, password } = req.body;

    const user = await User.findOne({
      $or: [
        email ? { email: email.toLowerCase().trim() } : null,
        phoneNumber ? { phoneNumber: phoneNumber.trim() } : null
      ].filter(Boolean)
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        friendCode: user.friendCode,
        avatar: user.avatar,
        status: user.status
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
