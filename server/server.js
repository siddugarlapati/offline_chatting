import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/user.js';
import messageRoutes from './routes/message.js';
import { authenticateSocket } from './middleware/auth.js';
import { validateEnv } from './config/validateEnv.js';
import { configureCloudinary } from './config/cloudinary.js';

dotenv.config();

// Validate environment variables before starting
validateEnv();

// Configure Cloudinary (optional for media uploads)
configureCloudinary();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Socket.IO for real-time messaging
const onlineUsers = new Map();

io.use(authenticateSocket);

io.on('connection', (socket) => {
  const userId = socket.user.id;
  onlineUsers.set(userId, socket.id);
  
  // Broadcast online status
  socket.broadcast.emit('user-online', userId);
  
  // Join user's personal room
  socket.join(userId);

  // Handle typing indicator
  socket.on('typing', ({ recipientId }) => {
    const recipientSocketId = onlineUsers.get(recipientId);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('user-typing', { userId });
    }
  });

  socket.on('stop-typing', ({ recipientId }) => {
    const recipientSocketId = onlineUsers.get(recipientId);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('user-stop-typing', { userId });
    }
  });

  // Handle new message
  socket.on('send-message', async (data) => {
    const recipientSocketId = onlineUsers.get(data.recipientId);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('receive-message', data);
    }
  });

  // Handle message read
  socket.on('message-read', ({ messageId, recipientId }) => {
    const recipientSocketId = onlineUsers.get(recipientId);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('message-read-update', { messageId });
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    onlineUsers.delete(userId);
    socket.broadcast.emit('user-offline', userId);
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
