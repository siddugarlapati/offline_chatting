# ⚡ Quick Deploy Checklist

## 1. MongoDB Atlas (5 min)
- [ ] Create account at mongodb.com/cloud/atlas
- [ ] Create FREE cluster
- [ ] Create database user
- [ ] Allow access from anywhere (0.0.0.0/0)
- [ ] Copy connection string

## 2. Deploy Backend (10 min)
- [ ] Go to render.com
- [ ] New Web Service
- [ ] Connect GitHub repo: `siddugarlapati/offline_chatting`
- [ ] Root Directory: `server`
- [ ] Build: `npm install`
- [ ] Start: `npm start`
- [ ] Add environment variables:
  - `MONGODB_URI` = your MongoDB connection string
  - `JWT_SECRET` = click Generate
  - `NODE_ENV` = production
- [ ] Deploy and copy backend URL

## 3. Deploy Frontend (10 min)
- [ ] New Static Site
- [ ] Same repo: `siddugarlapati/offline_chatting`
- [ ] Root Directory: `client`
- [ ] Build: `npm install && npm run build`
- [ ] Publish: `dist`
- [ ] Add environment variables:
  - `VITE_API_URL` = `https://YOUR-BACKEND.onrender.com/api`
  - `VITE_SOCKET_URL` = `https://YOUR-BACKEND.onrender.com`
- [ ] Deploy and copy frontend URL

## 4. Update Backend
- [ ] Go to backend service
- [ ] Environment → `CLIENT_URL` = your frontend URL
- [ ] Save (auto-redeploys)

## 5. Test
- [ ] Visit frontend URL
- [ ] Register account
- [ ] Get friend code
- [ ] Test in incognito
- [ ] Add friends
- [ ] Send messages

## ✅ Done!

Your app is live at:
- Frontend: `https://secure-chat-frontend.onrender.com`
- Backend: `https://secure-chat-backend.onrender.com`

Total time: ~25 minutes
Total cost: $0
