# 🚀 Deployment Guide for HR Access

This guide will help you:
1. Push your code to GitHub (safely excluding .env files)
2. Deploy your app so HR can access it via a link

## 📤 Step 1: Push to GitHub

### 1.1 Verify .gitignore is working
The `.gitignore` file has been created and will exclude:
- ✅ `.env` files (environment variables)
- ✅ `node_modules/` (dependencies)
- ✅ Build artifacts
- ✅ IDE files

### 1.2 Add and commit your files
```bash
# Add all files (gitignore will automatically exclude sensitive files)
git add .

# Verify what will be committed (should NOT see .env or node_modules)
git status

# Commit your changes
git commit -m "Initial commit: Task Management App with authentication and CRUD operations"

# Push to GitHub
git push origin main
```

## 🌐 Step 2: Deploy Your Application

You need to deploy both **Frontend** and **Backend** separately. Here are the best options:

### Option A: Vercel (Recommended - Easiest for Full-Stack)

**Frontend (Vercel):**
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "New Project"
3. Import your GitHub repository
4. Set **Root Directory** to `Frontend`
5. Add environment variable:
   - `VITE_API_URL` = `https://your-backend-url.vercel.app/api` (you'll get this after backend deployment)
6. Click Deploy

**Backend (Vercel):**
1. Create another Vercel project
2. Set **Root Directory** to `Backend`
3. Add environment variables:
   - `MONGO_URI` = Your MongoDB Atlas connection string
   - `JWT_SECRET` = A strong random key (e.g., generate with: `openssl rand -base64 32`)
   - `JWT_EXPIRES_IN` = `7d`
   - `PORT` = `5000` (Vercel handles this automatically)
4. Click Deploy
5. Update Frontend's `VITE_API_URL` with the backend URL

### Option B: Render (Good for Backend + Database)

**Backend (Render):**
1. Go to [render.com](https://render.com) and sign up
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Settings:
   - **Name**: `task-app-backend`
   - **Root Directory**: `Backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: `Node`
5. Add environment variables:
   - `MONGO_URI` = Your MongoDB Atlas connection string
   - `JWT_SECRET` = A strong random key
   - `JWT_EXPIRES_IN` = `7d`
   - `PORT` = `5000`
6. Click "Create Web Service"

**Frontend (Vercel or Netlify):**
1. Deploy frontend to Vercel (same as Option A)
2. Set `VITE_API_URL` to your Render backend URL

### Option C: Netlify (Frontend) + Railway/Render (Backend)

**Frontend (Netlify):**
1. Go to [netlify.com](https://netlify.com) and sign up
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Settings:
   - **Base directory**: `Frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `Frontend/dist`
5. Add environment variable:
   - `VITE_API_URL` = Your backend URL
6. Click "Deploy site"

**Backend (Railway or Render):**
- Follow similar steps as Option B

## 🗄️ Step 3: Set Up MongoDB Atlas (Free)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a free cluster (M0 - Free tier)
4. Create a database user (username and credentials)
5. Whitelist IP address: `0.0.0.0/0` (allows all IPs - for production use specific IPs)
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user credentials
   - Format: `mongodb+srv://[USERNAME]:[PASSWORD]@[CLUSTER].mongodb.net/taskapp?retryWrites=true&w=majority`
   - Note: Replace [USERNAME], [PASSWORD], and [CLUSTER] with your actual values from MongoDB Atlas

## 📋 Deployment Checklist

### Before Deployment:
- [ ] Create MongoDB Atlas account and cluster
- [ ] Get MongoDB connection string
- [ ] Generate a strong JWT_SECRET key (use: `openssl rand -base64 32` or any random string)
- [ ] Test your app locally to ensure it works

### Backend Deployment:
- [ ] Deploy backend to Vercel/Render/Railway
- [ ] Add all environment variables (MONGO_URI, JWT_SECRET, JWT_EXPIRES_IN, PORT)
- [ ] Test backend API endpoints
- [ ] Copy backend URL (e.g., `https://your-backend.vercel.app`)

### Frontend Deployment:
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Set `VITE_API_URL` environment variable to your backend URL
- [ ] Rebuild/redeploy frontend after setting environment variable
- [ ] Test the deployed frontend

### After Deployment:
- [ ] Test registration/login flow
- [ ] Test task CRUD operations
- [ ] Verify CORS is working (frontend can call backend)
- [ ] Share the frontend URL with HR

## 🔗 Quick Start Commands

### For GitHub Push:
```bash
git add .
git status  # Verify .env files are NOT listed
git commit -m "Deploy: Task Management App"
git push origin main
```

### Generate JWT Key:
```bash
# Windows PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Or use an online generator: https://randomkeygen.com/
```

## 🎯 Recommended: Vercel for Both (Easiest)

**Why Vercel?**
- ✅ Free tier is generous
- ✅ Automatic HTTPS
- ✅ Easy environment variable management
- ✅ Automatic deployments on git push
- ✅ Supports both frontend and backend
- ✅ Great documentation

**Steps:**
1. Deploy Backend first on Vercel
2. Get backend URL
3. Deploy Frontend on Vercel with `VITE_API_URL` pointing to backend
4. Share frontend URL with HR

## 📝 Important Notes

1. **Never commit `.env` files** - They contain sensitive information!
2. **Always set environment variables** in your hosting platform's dashboard
3. **Update CORS** in backend if needed (should allow your frontend domain)
4. **Test thoroughly** before sharing with HR
5. **Keep your MongoDB connection string secure**

## 🆘 Troubleshooting

**Frontend can't connect to backend:**
- Check `VITE_API_URL` is set correctly
- Verify backend is running and accessible
- Check CORS settings in backend

**Backend errors:**
- Verify MongoDB connection string is correct
- Check all environment variables are set
- Check backend logs in hosting platform

**Build fails:**
- Ensure `package.json` has correct scripts
- Check Node.js version compatibility
- Review build logs for specific errors

---

**Need help?** Check the hosting platform's documentation or logs for specific error messages.

