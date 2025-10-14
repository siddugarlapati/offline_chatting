# 🚀 How to Start the Application

## Prerequisites Check
✅ MongoDB installed (v8.0.9 detected)
✅ Dependencies installed
✅ Environment files configured

## Start the Application

### Option 1: Start Everything at Once (Recommended)
Open a terminal in the project root and run:
```bash
npm run dev
```

This will start both the backend and frontend servers simultaneously.

### Option 2: Start Servers Separately

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```
Backend will run on: http://localhost:5000

**Terminal 2 - Frontend Server:**
```bash
cd client
npm run dev
```
Frontend will run on: http://localhost:5173

**Terminal 3 - MongoDB (if not running as service):**
```bash
mongod
```

## Access the Application

Once both servers are running:
1. Open your browser
2. Go to: http://localhost:5173
3. Register a new account
4. Start chatting!

## Troubleshooting

### MongoDB Connection Error
If you see "MongoDB connection error":
- Make sure MongoDB is running
- Check if it's on port 27017
- Or start it with: `mongod`

### Port Already in Use
If port 5000 or 5173 is busy:
- Change PORT in `server/.env`
- Change VITE_API_URL in `client/.env`

### Module Not Found
Run:
```bash
npm run install-all
```

## What to Expect

1. **Backend Console:**
   - ✅ Environment variables validated
   - ✅ MongoDB connected
   - ⚠️  Cloudinary not configured (optional)
   - 🚀 Server running on port 5000

2. **Frontend Console:**
   - ⚡ Vite dev server
   - 🎯 Local: http://localhost:5173

3. **Browser:**
   - Beautiful login/register page
   - Create account and get your friend code
   - Add friends and start chatting!

## Features to Test

- ✅ Register with email or phone
- ✅ Login
- ✅ Get unique friend code (e.g., SID-ABC123)
- ✅ Add friends by code
- ✅ Real-time messaging
- ✅ Typing indicators
- ✅ Online/offline status
- ✅ Read receipts
- ✅ Dark/light mode toggle
- ✅ Profile editing
- ⚠️  Media uploads (requires Cloudinary setup)

Enjoy your secure chat app! 🎉
