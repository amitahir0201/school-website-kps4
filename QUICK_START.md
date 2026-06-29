# Quick Start Guide - KPS4

## 🚀 Get Started in 5 Minutes

### Prerequisites

- Node.js installed (v14+)
- MongoDB Atlas account (free tier available)
- Cloudinary account (free tier available)

### Step 1: Clone & Setup (1 min)

```bash
# Clone the repository
git clone <your-repo-url>
cd KPS4

# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
cd ..
```

### Step 2: Configure Environment (2 min)

**Backend (.env.development):**

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kps4?retryWrites=true&w=majority
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
PORT=5000
```

**Frontend (.env):**

```env
VITE_API_BASE_URL=http://localhost:5000
```

### Step 3: Start Development Servers (1 min)

**Terminal 1:**

```bash
cd backend
npm run dev
# Opens on http://localhost:5000
```

**Terminal 2:**

```bash
cd frontend
npm run dev
# Opens on http://localhost:5173
```

### Step 4: Load Sample Data (1 min)

```bash
cd backend
npm run seed
```

**Default Credentials:**

- Username: `admin`
- Password: `admin123`

---

## 📖 Common Commands

### Development

```bash
# Backend dev server
cd backend && npm run dev

# Frontend dev server
cd frontend && npm run dev

# Seed database
cd backend && npm run seed
```

### Production

```bash
# Build frontend
cd frontend && npm run build

# Start backend production
cd backend && npm start

# Check dependencies for vulnerabilities
npm audit
```

---

## 🌐 Key URLs

| Service  | Development    | Production   |
| -------- | -------------- | ------------ |
| Frontend | localhost:5173 | vercel.app   |
| Backend  | localhost:5000 | onrender.com |

---

## 🐛 Troubleshooting

### Port already in use?

```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 5173
npx kill-port 5173
```

### Module not found?

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### CSS not loading?

- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild: `npm run build`
- Restart dev server

### API 404 errors?

- Check backend is running on port 5000
- Verify VITE_API_BASE_URL in frontend/.env
- Check console for error details

---

## 📚 More Information

- **Full Setup Guide:** See README.md
- **Deployment Instructions:** See DEPLOYMENT_GUIDE.md
- **Project Status:** See PROJECT_STATUS.md

---

## 🚀 Ready to Deploy?

1. Update credentials (Cloudinary, MongoDB, JWT_SECRET)
2. Follow DEPLOYMENT_GUIDE.md for Render (backend)
3. Follow DEPLOYMENT_GUIDE.md for Vercel (frontend)

---

**You're all set! Happy coding! 🎉**
