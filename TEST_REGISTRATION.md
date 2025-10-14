# 🧪 Test Registration Step-by-Step

## Are Your Servers Running?

### Check Backend
Open terminal and look for:
```
✅ Environment variables validated
✅ MongoDB connected
🚀 Server running on port 5000
```

### Check Frontend
Look for:
```
⚡ Vite dev server
🎯 Local: http://localhost:5173
```

**If you don't see these, run:** `npm run dev`

---

## Registration Test

### 1. Open Browser
Go to: **http://localhost:5173**

### 2. What Do You See?

#### If you see "Create Account" page ✅
- Title: "Create Account"
- Subtitle: "Join SecureChat today"
- Form with Name, Email/Phone, Password
- **This is the REGISTER page - GOOD!**

#### If you see "Welcome Back" page ❌
- Title: "Welcome Back"
- Subtitle: "Sign in to continue chatting"
- **This is the LOGIN page - WRONG!**
- **Solution:** Click "Sign Up" at the bottom OR go to http://localhost:5173/register

### 3. Fill the Registration Form

**Example values:**
```
Name: Test User
Email: test@example.com
Password: test123
```

**Important:**
- Password must be at least 6 characters
- Email can be fake (no verification needed)
- Don't use special characters in name

### 4. Click "Sign Up" Button

### 5. What Happens?

#### Success ✅
- You're redirected to Home page
- You see "Chats" at the top
- You see your friend code (e.g., SID-ABC123)
- You see "No friends yet" message

#### Error: "User already exists" ⚠️
- This email is already registered
- **Solution:** Use a different email OR go to login page

#### Error: "Invalid credentials" ❌
- You're on the WRONG page (Login instead of Register)
- **Solution:** Go to http://localhost:5173/register

#### Error: Network error / Can't connect 🔴
- Backend is not running
- **Solution:** Run `npm run dev` in terminal

#### Error: MongoDB connection error 🔴
- MongoDB is not running
- **Solution:** Start MongoDB with `mongod`

---

## Quick Copy-Paste Test

### Test User 1
```
Name: Alice
Email: alice@test.com
Password: alice123
```

### Test User 2 (for testing chat)
```
Name: Bob
Email: bob@test.com
Password: bob123
```

---

## Verify Registration Worked

After clicking "Sign Up", you should:
1. ✅ See the Home page (not login page)
2. ✅ See "Chats" title at top
3. ✅ See your profile icon (top right)
4. ✅ See "Add Friend" button (+)
5. ✅ See "No friends yet" message

If you see all of these → **Registration successful!** 🎉

---

## Still Getting "Invalid Credentials"?

This means you're on the **LOGIN** page, not **REGISTER** page.

### How to tell the difference:

**LOGIN page:**
- URL: http://localhost:5173/login
- Title: "Welcome Back"
- Button says: "Sign In"
- Bottom text: "Don't have an account? Sign Up"

**REGISTER page:**
- URL: http://localhost:5173/register
- Title: "Create Account"
- Button says: "Sign Up"
- Bottom text: "Already have an account? Sign In"

### Solution:
1. Look at the URL in your browser
2. If it says `/login`, change it to `/register`
3. Or click the "Sign Up" link at the bottom

---

## Test Backend Directly

If registration still fails, test the backend API directly:

### Open a new terminal and run:
```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test\",\"email\":\"test@test.com\",\"password\":\"test123\"}"
```

### Expected response:
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "Test",
    "email": "test@test.com",
    "friendCode": "SID-ABC123"
  }
}
```

If you get this response, the backend works! The issue is in the frontend.

---

## Need More Help?

1. Take a screenshot of what you see
2. Check browser console (F12) for errors
3. Check terminal for backend errors
4. Make sure you're on http://localhost:5173/register (not /login)
