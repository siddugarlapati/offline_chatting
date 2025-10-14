# 🧹 Clear Database (Optional)

If you have corrupted data from failed registration attempts, you can clear the database.

## Method 1: Using the Script (Easiest)

Run this command in your terminal:
```bash
cd server
npm run clear-db
```

This will:
- ✅ Delete all users
- ✅ Delete all messages
- ✅ Give you a fresh start

## Method 2: Skip Clearing (Recommended)

**You don't actually need to clear the database!**

Just try registering with a **different email**:
- ❌ Don't use: test@example.com (if it failed before)
- ✅ Use instead: test2@example.com, alice@test.com, etc.

## After Clearing or Using New Email

1. **Restart backend server:**
   ```bash
   npm run dev
   ```

2. **Go to register page:**
   ```
   http://localhost:5173/register
   ```

3. **Register with new credentials:**
   - Name: Test User
   - Email: newuser@test.com (use a new email!)
   - Password: test123

4. **Click "Sign Up"**

5. **Success!** You should see:
   - Home page with "Chats" title
   - Your unique friend code (SID-XXXXXX)
   - "No friends yet" message

## Quick Test Users

Try these fresh emails:
- user1@test.com
- user2@test.com
- alice@test.com
- bob@test.com
- john@test.com

Each will get a unique friend code! 🎉
