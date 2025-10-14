# 🤖 Automated Deployment

## Option 1: One-Click Deploy Button (Easiest!)

1. **Click this button:**
   
   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/siddugarlapati/offline_chatting)

2. **Sign in to Render** (with GitHub)

3. **Fill in ONLY these values:**
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Click "Generate" button
   - `CLIENT_URL`: Leave empty for now

4. **Click "Apply"** - Render will deploy everything automatically!

5. **After deployment:**
   - Copy your frontend URL
   - Go to backend service → Environment
   - Update `CLIENT_URL` with frontend URL
   - Save

**Done! Your app is live!** 🎉

---

## Option 2: Manual Steps (15 minutes)

### Step 1: Get MongoDB Connection String (5 min)

1. Go to https://mongodb.com/cloud/atlas
2. Sign up (free)
3. Create FREE cluster (M0)
4. Create database user:
   - Username: `chatapp`
   - Password: Click "Autogenerate" → **SAVE IT!**
5. Network Access → "Allow Access from Anywhere"
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the string
   - Replace `<password>` with your saved password
   - Replace `<dbname>` with `secure-chat`

Example:
```
mongodb+srv://chatapp:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/secure-chat
```

**SAVE THIS!**

---

### Step 2: Deploy Backend (5 min)

1. Go to https://render.com
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Select repository: `siddugarlapati/offline_chatting`
5. Fill in:
   - **Name:** `secure-chat-backend`
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = (paste your MongoDB string)
   - `JWT_SECRET` = (click Generate)
   - `PORT` = `5000`
7. Click "Create Web Service"
8. Wait 5-10 minutes
9. **Copy the backend URL** (e.g., `https://secure-chat-backend.onrender.com`)

---

### Step 3: Deploy Frontend (5 min)

1. Click "New +" → "Static Site"
2. Select same repository
3. Fill in:
   - **Name:** `secure-chat-frontend`
   - **Root Directory:** `client`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add Environment Variables:
   - `VITE_API_URL` = `https://YOUR-BACKEND-URL.onrender.com/api`
   - `VITE_SOCKET_URL` = `https://YOUR-BACKEND-URL.onrender.com`
   
   (Replace YOUR-BACKEND-URL with the URL from Step 2!)

5. Click "Create Static Site"
6. Wait 5-10 minutes
7. **Copy the frontend URL**

---

### Step 4: Update Backend (1 min)

1. Go to backend service
2. Click "Environment"
3. Add/Update:
   - `CLIENT_URL` = (paste your frontend URL)
4. Click "Save Changes"
5. Backend will auto-redeploy

---

## ✅ Test Your App

1. Visit your frontend URL
2. Register an account
3. Get your friend code
4. Open incognito window
5. Register another account
6. Add each other as friends
7. Start chatting!

---

## 🎯 What You Need

### Required:
- ✅ GitHub account (you have this!)
- ✅ Render account (free - sign up with GitHub)
- ✅ MongoDB Atlas account (free)

### Optional:
- ⚪ Cloudinary account (for media uploads)

---

## 💰 Cost

**$0/month** - Everything is free!

- Render Free Tier: 750 hours/month
- MongoDB Atlas M0: Free forever
- Cloudinary Free: 25GB storage

---

## ⏱️ Time Required

- **With One-Click Deploy:** 10 minutes
- **Manual Deployment:** 15 minutes

---

## 🆘 Need Help?

### Common Issues:

**"Cannot connect to database"**
- Check MongoDB connection string
- Make sure you replaced `<password>` and `<dbname>`
- Verify Network Access allows 0.0.0.0/0

**"Frontend can't reach backend"**
- Make sure `VITE_API_URL` ends with `/api`
- Make sure `VITE_SOCKET_URL` does NOT end with `/api`
- Check `CLIENT_URL` in backend matches frontend URL

**"Service won't start"**
- Check logs in Render dashboard
- Verify all environment variables are set
- Make sure Root Directory is correct

---

## 🔄 Update Your App

After making changes:

```bash
git add .
git commit -m "Your changes"
git push origin main
```

Render will automatically detect and redeploy! 🚀

---

## 📱 Share Your App

Once deployed, share your frontend URL:
```
https://secure-chat-frontend.onrender.com
```

Anyone can:
- Register an account
- Get a friend code
- Add friends
- Start chatting securely!

---

## 🎉 You're Done!

Your secure chat app is now:
- ✅ Live on the internet
- ✅ Accessible worldwide
- ✅ Free to use
- ✅ Automatically backed up
- ✅ Auto-deploys on git push

Congratulations! 🎊
