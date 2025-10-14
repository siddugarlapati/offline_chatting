import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, Paperclip, Mic, Image, Check, CheckCheck } from 'lucide-react';
import { messageAPI, userAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';
import socketService from '../services/socket';
import { dbService } from '../services/db';

export default function Chat() {
  const { userId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [friend, setFriend] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [recording, setRecording] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadFriend();
    loadMessages();

    const socket = socketService.socket;
    if (socket) {
      socket.on('receive-message', handleReceiveMessage);
      socket.on('user-typing', handleUserTyping);
      socket.on('user-stop-typing', handleUserStopTyping);
      socket.on('message-read-update', handleMessageRead);
      socket.on('user-online', (id) => id === userId && setIsOnline(true));
      socket.on('user-offline', (id) => id === userId && setIsOnline(false));
    }

    return () => {
      if (socket) {
        socket.off('receive-message', handleReceiveMessage);
        socket.off('user-typing', handleUserTyping);
        socket.off('user-stop-typing', handleUserStopTyping);
        socket.off('message-read-update', handleMessageRead);
      }
    };
  }, [userId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadFriend = async () => {
    try {
      const response = await userAPI.getFriends();
      const foundFriend = response.data.find(f => f.id === userId);
      setFriend(foundFriend);
    } catch (error) {
      console.error('Failed to load friend:', error);
    }
  };

  const loadMessages = async () => {
    try {
      const response = await messageAPI.getConversation(userId);
      setMessages(response.data);
      await dbService.saveMessage({ conversationId: userId, messages: response.data });
    } catch (error) {
      const cached = await dbService.getMessages(userId);
      if (cached.length > 0) setMessages(cached[0].messages);
    }
  };

  const handleReceiveMessage = (message) => {
    if (message.sender === userId) {
      setMessages(prev => [...prev, message]);
      messageAPI.markAsRead(message.id);
    }
  };

  const handleUserTyping = ({ userId: typingUserId }) => {
    if (typingUserId === userId) setIsTyping(true);
  };

  const handleUserStopTyping = ({ userId: typingUserId }) => {
    if (typingUserId === userId) setIsTyping(false);
  };

  const handleMessageRead = ({ messageId }) => {
    setMessages(prev => prev.map(msg =>
      msg.id === messageId ? { ...msg, isRead: true } : msg
    ));
  };

  const handleTyping = () => {
    socketService.emit('typing', { recipientId: userId });
    
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    
    typingTimeoutRef.current = setTimeout(() => {
      socketService.emit('stop-typing', { recipientId: userId });
    }, 1000);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const tempMessage = {
      id: Date.now(),
      content: newMessage,
      sender: user.id,
      recipient: userId,
      type: 'text',
      createdAt: new Date(),
      isDelivered: false
    };

    setMessages(prev => [...prev, tempMessage]);
    setNewMessage('');

    try {
      const response = await messageAPI.sendMessage({
        recipientId: userId,
        content: newMessage,
        type: 'text'
      });

      setMessages(prev => prev.map(msg =>
        msg.id === tempMessage.id ? response.data : msg
      ));

      socketService.emit('send-message', response.data);
    } catch (error) {
      await dbService.savePendingMessage(tempMessage);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const response = await messageAPI.uploadMedia(file);
      
      const message = await messageAPI.sendMessage({
        recipientId: userId,
        content: response.data.url,
        type: file.type.startsWith('image/') ? 'image' : 'file',
        fileName: response.data.fileName,
        fileSize: response.data.fileSize
      });

      setMessages(prev => [...prev, message.data]);
      socketService.emit('send-message', message.data);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </button>
        
        <div className="flex items-center gap-3 flex-1">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              {friend?.name?.charAt(0).toUpperCase()}
            </div>
            {isOnline && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
            )}
          </div>
          <div>
            <h2 className="font-semibold text-gray-800 dark:text-white">{friend?.name}</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {isTyping ? 'typing...' : isOnline ? 'online' : 'offline'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {messages.map((message) => {
            const isSent = message.sender === user.id;
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    isSent
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white'
                  }`}
                >
                  {message.type === 'image' ? (
                    <img src={message.content} alt="" className="rounded-lg max-w-full" />
                  ) : (
                    <p>{message.content}</p>
                  )}
                  <div className={`flex items-center gap-1 mt-1 text-xs ${isSent ? 'text-blue-100' : 'text-gray-500'}`}>
                    <span>{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isSent && (
                      message.isRead ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input
            type="file"
            id="file-upload"
            className="hidden"
            onChange={handleFileUpload}
            accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
          />
          <label
            htmlFor="file-upload"
            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full cursor-pointer transition"
          >
            <Paperclip className="w-5 h-5" />
          </label>

          <input
            type="text"
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
          />

          <button
            type="submit"
            className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:shadow-lg transition"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
