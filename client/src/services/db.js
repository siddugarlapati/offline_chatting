import { openDB } from 'idb';

const DB_NAME = 'SecureChatDB';
const DB_VERSION = 1;

export const initDB = async () => {
  return await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('messages')) {
        const messageStore = db.createObjectStore('messages', { keyPath: 'id', autoIncrement: true });
        messageStore.createIndex('conversationId', 'conversationId');
        messageStore.createIndex('timestamp', 'timestamp');
      }
      
      if (!db.objectStoreNames.contains('pendingMessages')) {
        db.createObjectStore('pendingMessages', { keyPath: 'id', autoIncrement: true });
      }

      if (!db.objectStoreNames.contains('friends')) {
        db.createObjectStore('friends', { keyPath: 'id' });
      }
    }
  });
};

export const dbService = {
  async saveMessage(message) {
    const db = await initDB();
    return await db.add('messages', message);
  },

  async getMessages(conversationId) {
    const db = await initDB();
    const tx = db.transaction('messages', 'readonly');
    const index = tx.store.index('conversationId');
    return await index.getAll(conversationId);
  },

  async savePendingMessage(message) {
    const db = await initDB();
    return await db.add('pendingMessages', message);
  },

  async getPendingMessages() {
    const db = await initDB();
    return await db.getAll('pendingMessages');
  },

  async deletePendingMessage(id) {
    const db = await initDB();
    return await db.delete('pendingMessages', id);
  }
};
