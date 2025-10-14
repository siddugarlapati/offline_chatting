# 🔧 Troubleshooting "Invalid Credentials" Error

## Problem
You're seeing "Invalid credentials" error when trying to use the app.

## Root Cause
You're trying to **LOGIN** but you haven't **REGISTERED** yet!

## Solution

### Step 1: Make Sure Servers Are Running
Open a terminal and run:
```bash
npm run dev
```

You should see:
- ✅ Backend: Server running on port 5000
- ✅ Frontend: Local: http://localhost:5173

### Step 2: Go to Register Page
Open your browser and go to:
```
http://localhost:5173/register
```

OR click the "Sign Up" link at the bottom of the login page.

### Step 3: Create Your First Account
Fill in the form:
- **Name:** John Doe
- **Email:** john@test.com (or any email)
- **Password:** test123 (minimum 6 characters)

Click **"Sign Up"** button.

### Step 4: You're In!
After successful registration:
- ✅ You'll be automatically logged in
- ✅ You'll see your unique friend code (e.g., SID-ABC123)
- ✅ You'll be on the Home page

## Common Mistakes

### ❌ Mistake 1: Trying to Login First
**Problem:** You go to /login and try to sign in
**Solution:** You need to register first! Go to /register

### ❌ Mistake 2: Backend Not Running
**Problem:** Registration fails silently
**Solution:** Make sure you ran `npm run dev` and both servers are running

### ❌ Mistake 3: MongoDB Not Running
**Problem:** Can't connect to database
**Solution:** 
- Check if MongoDB is running: `mongod --version`
- Start MongoDB if needed: `mongod`

### ❌ Mistake 4: Wrong URL
**Problem:** Page not loading
**Solution:** Use http://localhost:5173/register (not /signup)

## Quick Test

1. **Clear browser data** (Ctrl+Shift+Delete) - clear cookies/storage
2. **Close all browser tabs**
3. **Open fresh tab:** http://localhost:5173/register
4. **Fill form and click Sign Up**
5. **Should work!** ✅

## Still Having Issues?

### Check Backend Console
Look for errors in the terminal where you ran `npm run dev`:
- MongoDB connection errors?
- Port already in use?
- Missing environment variables?

### Check Browser Console
Press F12 and look for errors:
- Network errors (red)?
- API connection issues?
- CORS errors?

### Verify Environment Files Exist
```bash
# Check if these files exist:
server/.env
client/.env
```

If missing, copy from examples:
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

## Test Registration Manually

### Using Browser
1. Go to: http://localhost:5173/register
2. Open DevTools (F12) → Network tab
3. Fill form and click Sign Up
4. Watch the network request
5. Should see: POST /api/auth/register → Status 201 ✅

### Using curl (if backend is running)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\"}"
```

Should return user data with friend code.

## Success Checklist
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB running
- [ ] Went to /register (not /login)
- [ ] Filled all fields (name, email, password 6+ chars)
- [ ] Clicked "Sign Up" button
- [ ] Got redirected to home page with friend code

If all checked ✅ and still not working, check the browser console for specific error messages!
