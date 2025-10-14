import { motion } from 'framer-motion';
import { Check, CheckCheck } from 'lucide-react';

export default function MessageBubble({ message, isSent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-2 shadow-md ${
          isSent
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-sm'
            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-bl-sm'
        }`}
      >
        {message.type === 'image' ? (
          <img 
            src={message.content} 
            alt="Shared image" 
            className="rounded-lg max-w-full mb-1"
          />
        ) : message.type === 'video' ? (
          <video 
            src={message.content} 
            controls 
            className="rounded-lg max-w-full mb-1"
          />
        ) : message.type === 'audio' ? (
          <audio src={message.content} controls className="mb-1" />
        ) : message.type === 'file' ? (
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded">
              📄
            </div>
            <div>
              <p className="font-medium">{message.fileName}</p>
              <p className="text-xs opacity-75">
                {(message.fileSize / 1024).toFixed(2)} KB
              </p>
            </div>
          </div>
        ) : (
          <p className="break-words">{message.content}</p>
        )}
        
        <div className={`flex items-center gap-1 mt-1 text-xs ${
          isSent ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
        }`}>
          <span>
            {new Date(message.createdAt).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
          {isSent && (
            message.isRead ? (
              <CheckCheck className="w-3 h-3" />
            ) : message.isDelivered ? (
              <CheckCheck className="w-3 h-3 opacity-50" />
            ) : (
              <Check className="w-3 h-3 opacity-50" />
            )
          )}
        </div>
      </div>
    </motion.div>
  );
}
