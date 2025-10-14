# SecureChat - Private Messaging App

A secure, stylish, offline-capable chat application with end-to-end encryption, friend codes, and real-time messaging.

## 🚀 One-Click Deploy

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/siddugarlapati/offline_chatting)

Click the button above to deploy automatically!

## Features

- **Authentication**: Email or phone number login with encrypted local storage
- **Unique Friend Codes**: Each user gets a unique code (e.g., SID-ABC123) for adding friends
- **End-to-End Encryption**: AES-256-GCM encryption for all messages
- **Real-Time Messaging**: Socket.IO for instant message delivery
- **Media Sharing**: Send photos, videos, audio, and files
- **Offline Support**: Service Workers + IndexedDB for offline functionality
- **Modern UI**: WhatsApp/iMessage-inspired design with dark mode
- **Read Receipts**: Single and double check marks
- **Typing Indicators**: See when friends are typing
- **Online Status**: Real-time online/offline indicators

## Tech Stack

### Frontend
- React 18 + Vite
- TailwindCSS for styling
- Framer Motion for animations
- Zustand for state management
- Socket.IO Client for real-time communication
- IndexedDB (idb) for offline storage
- Web Crypto API for encryption

### Backend
- Node.js + Express
- Socket.IO for WebSocket connections
- MongoDB + Mongoose
- JWT authentication
- Bcrypt for password hashing
- Cloudinary for media storage
- Multer for file uploads

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account
- Cloudinary account (for media uploads)

### Installation

1. Clone the repository and install dependencies:
```bash
npm run install-all
```

2. Configure environment variables:

**IMPORTANT: Never commit .env files to version control!**

Copy and configure environment files:
```bash
# Server environment
cp server/.env.example server/.env
# Edit server/.env and add your credentials

# Client environment
cp client/.env.example client/.env
# Edit client/.env and add your API URLs
```

Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

See `SECURITY.md` for detailed security guidelines.

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Run the application:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend dev server on http://localhost:5173

## Usage

1. **Register**: Create an account with email/phone and password
2. **Get Friend Code**: Your unique code is displayed on the home screen
3. **Add Friends**: Enter a friend's code or scan their QR code
4. **Start Chatting**: Click on a friend to open the chat window
5. **Send Media**: Use the paperclip icon to attach photos, videos, or files
6. **Customize**: Toggle dark mode and update your profile

## Deployment

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to Render/Railway
3. Add environment variables
4. Deploy

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
```
Deploy the `dist` folder to Vercel or Netlify

### Database
Use MongoDB Atlas for production database

## Project Structure

```
secure-chat-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API, socket, encryption
│   │   ├── store/         # Zustand stores
│   │   └── App.jsx
│   └── public/
│       └── sw.js          # Service Worker
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   └── server.js
└── README.md
```

## Security Features

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens for authentication
- AES-256-GCM encryption for messages
- HTTPS recommended for production
- CORS configured
- Input validation

## Offline Functionality

- Service Worker caches app shell
- IndexedDB stores messages locally
- Pending messages queued and synced when online
- Works without internet connection

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
