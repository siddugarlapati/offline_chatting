import express from 'express';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get current user
router.get('/me', authenticate, async (req, res) => {
  res.json(req.user);
});

// Update profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const { name, status } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, status },
      { new: true }
    ).select('-password');
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add friend by code
router.post('/friends/add', authenticate, async (req, res) => {
  try {
    const { friendCode } = req.body;
    
    const friend = await User.findOne({ friendCode }).select('-password');
    
    if (!friend) {
      return res.status(404).json({ error: 'Friend code not found' });
    }

    if (friend._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ error: 'Cannot add yourself' });
    }

    if (req.user.friends.includes(friend._id)) {
      return res.status(400).json({ error: 'Already friends' });
    }

    await User.findByIdAndUpdate(req.user._id, {
      $push: { friends: friend._id }
    });

    await User.findByIdAndUpdate(friend._id, {
      $push: { friends: req.user._id }
    });

    res.json({ message: 'Friend added successfully', friend });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get friends list
router.get('/friends', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('friends', '-password')
      .select('friends');
    
    res.json(user.friends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
