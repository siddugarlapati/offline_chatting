# 🚀 Deploy to Render - Step by Step

## Prerequisites
- ✅ GitHub repository (already done!)
- ✅ MongoDB Atlas account (free)
- ✅ Cloudinary account (optional, for media)

## Part 1: Setup MongoDB Atlas (5 minutes)

### 1. Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Sign up with Google/GitHub or email

### 2. Create a Cluster
1. Choose **FREE** tier (M0)
2. Select **AWS** provider
3. Choose region closest to you
4. Click "Create Cluster"

### 3. Create Database User
1. Click "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Username: `chatapp`
4. Password: Click "Autogenerate Secure Password" → **SAVE THIS!**
5. Database User Privileges: "Read and write to any database"
6. Click "Add User"

### 4. Allow Network Access
1. Click "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### 5. Get Connection String
1. Click "Database" (left sidebar)
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your saved password
6. Replace `<dbname>` with `secure-chat`

Example:
```
mongodb+srv://chatapp:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/secure-chat?retryWrites=true&w=majority
```

**SAVE THIS CONNECTION STRING!**

---

## Part 2: Deploy Backend to Render

### 1. Go to Render Dashboard
1. Visit https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"

### 2. Connect Repository
1. Click "Connect account" to link GitHub
2. Find and select: `siddugarlapati/offline_chatting`
3. Click "Connect"

### 3. Configure Backend Service
Fill in these details:

**Name:** `secure-chat-backend`

**Region:** Oregon (US West) or closest to you

**Branch:** `main`

**Root Directory:** `server`

**Runtime:** Node

**Build Command:**
```
npm install
```

**Start Command:**
```
npm start
```

**Instance Type:** Free

### 4. Add Environment Variables
Click "Advanced" → "Add Environment Variable"

Add these one by one:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Your MongoDB connection string from Part 1 |
| `JWT_SECRET` | Click "Generate" button |
| `PORT` | `5000` |
| `CLIENT_URL` | Leave empty for now (we'll add after frontend) |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary name (or leave empty) |
| `CLOUDINARY_API_KEY` | Your Cloudinary key (or leave empty) |
| `CLOUDINARY_API_SECRET` | Your Cloudinary secret (or leave empty) |

### 5. Deploy Backend
1. Click "Create Web Service"
2. Wait 5-10 minutes for deployment
3. Once deployed, copy the URL (e.g., `https://secure-chat-backend.onrender.com`)

**SAVE THIS BACKEND URL!**

---

## Part 3: Deploy Frontend to Render

### 1. Create Static Site
1. Go back to Render Dashboard
2. Click "New +" → "Static Site"
3. Select same repository: `siddugarlapati/offline_chatting`

### 2. Configure Frontend Service
Fill in these details:

**Name:** `secure-chat-frontend`

**Branch:** `main`

**Root Directory:** `client`

**Build Command:**
```
npm install && npm run build
```

**Publish Directory:**
```
dist
```

### 3. Add Environment Variables
Click "Advanced" → "Add Environment Variable"

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://YOUR-BACKEND-URL.onrender.com/api` |
| `VITE_SOCKET_URL` | `https://YOUR-BACKEND-URL.onrender.com` |

Replace `YOUR-BACKEND-URL` with the backend URL from Part 2!

### 4. Deploy Frontend
1. Click "Create Static Site"
2. Wait 5-10 minutes
3. Once deployed, you'll get a URL like: `https://secure-chat-frontend.onrender.com`

---

## Part 4: Update Backend with Frontend URL

1. Go to your backend service in Render
2. Click "Environment"
3. Find `CLIENT_URL` variable
4. Update value to your frontend URL: `https://secure-chat-frontend.onrender.com`
5. Click "Save Changes"
6. Backend will automatically redeploy

---

## 🎉 Your App is Live!

Visit your frontend URL: `https://secure-chat-frontend.onrender.com`

### Test It:
1. Register a new account
2. Get your friend code
3. Open in incognito/another browser
4. Register another account
5. Add each other as friends
6. Start chatting!

---

## ⚠️ Important Notes

### Free Tier Limitations:
- Backend sleeps after 15 minutes of inactivity
- First request after sleep takes 30-60 seconds to wake up
- 750 hours/month free (enough for one service)

### To Keep Backend Awake:
Use a service like UptimeRobot (free) to ping your backend every 14 minutes.

### Custom Domain (Optional):
1. Buy domain from Namecheap/GoDaddy
2. In Render, go to Settings → Custom Domain
3. Add your domain and follow DNS instructions

---

## 🐛 Troubleshooting

### Backend won't start:
- Check Environment Variables are set correctly
- Check MongoDB connection string is correct
- View logs in Render dashboard

### Frontend can't connect to backend:
- Make sure `VITE_API_URL` includes `/api` at the end
- Make sure `VITE_SOCKET_URL` does NOT include `/api`
- Check CORS is allowing your frontend URL

### Database connection error:
- Verify MongoDB Atlas allows connections from anywhere (0.0.0.0/0)
- Check password in connection string is correct
- Make sure you replaced `<password>` and `<dbname>`

---

## 📊 Monitor Your App

### Render Dashboard:
- View logs
- Check metrics
- Monitor deployments

### MongoDB Atlas:
- View database collections
- Monitor connections
- Check storage usage

---

## 🔄 Update Your App

When you make changes:

```bash
git add .
git commit -m "Update: your changes"
git push origin main
```

Render will automatically detect the push and redeploy! 🚀

---

## 💰 Cost Breakdown

| Service | Cost |
|---------|------|
| Render Backend (Free tier) | $0 |
| Render Frontend (Free tier) | $0 |
| MongoDB Atlas (M0) | $0 |
| Cloudinary (Free tier) | $0 |
| **Total** | **$0/month** |

### To Upgrade Later:
- Render Starter: $7/month (no sleep, better performance)
- MongoDB M10: $9/month (better performance)
- Cloudinary Pro: $89/month (more storage)

---

Your secure chat app is now live and accessible worldwide! 🌍
