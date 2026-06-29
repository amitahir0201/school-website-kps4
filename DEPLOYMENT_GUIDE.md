# KPS4 Deployment Checklist

## Pre-Deployment Verification ✅

### Project Structure

- [x] Backend folder created with Express server
- [x] Frontend folder created with React/Vite setup
- [x] Both have separate package.json files
- [x] .env files configured for both
- [x] .gitignore files created
- [x] README.md with complete documentation

### Backend Setup

- [x] server.js configured with all API endpoints
- [x] seedData.js created with sample data
- [x] MongoDB Atlas connection configured
- [x] Cloudinary integration setup
- [x] JWT authentication implemented
- [x] CORS configured for frontend URL
- [x] Environment variables (MONGODB_URI, JWT_SECRET, etc.)
- [x] All dependencies installed (187 packages)

### Frontend Setup

- [x] React 18.2 with Vite 4.5.14
- [x] Tailwind CSS v4 properly configured
- [x] PostCSS and Tailwind config files converted to ES modules
- [x] All components created and functional
- [x] API configuration in src/config.js
- [x] .env file with VITE_API_BASE_URL
- [x] All dependencies installed (319 packages)

### Code Quality

- [x] footer.jsx HTML structure corrected (no h4/h5 inside p tags)
- [x] eventmain.jsx image URLs fixed (direct Cloudinary URLs)
- [x] MediaGallery.jsx property access fixed (img.url instead of img.path)
- [x] CSS loading verified
- [x] No console errors in development

### Database

- [x] seedData.js creates Admin collection
- [x] seedData.js creates EventImage collection
- [x] seedData.js creates Announcement collection
- [x] seedData.js creates Achievement collection
- [x] seedData.js creates Media collection
- [x] Sample data includes Cloudinary URLs

### Git

- [x] Repository initialized
- [x] Initial commit made
- [x] All files tracked
- [x] README updated
- [x] .gitignore properly configured

---

## Deployment Steps

### Step 1: Backend Deployment (Render)

1. **Push to GitHub**

   ```bash
   git push origin main
   ```

2. **Create Render Account**

   - Go to https://render.com
   - Sign up with GitHub

3. **Create Web Service**

   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select `KPS4` repository

4. **Configure Service**

   - Name: `kps4-backend`
   - Environment: `Node`
   - Region: Choose closest to your location
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`

5. **Add Environment Variables**

   ```
   MONGODB_URI=your_mongodb_atlas_uri_with_kps4_database
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=1h
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   FRONTEND_URL=your_vercel_frontend_url
   PORT=5000
   NODE_ENV=production
   ```

6. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy the service URL (e.g., https://kps4-backend.onrender.com)

### Step 2: Frontend Deployment (Vercel)

1. **Create Vercel Account**

   - Go to https://vercel.com
   - Sign up with GitHub

2. **Import Project**

   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**

   - Framework Preset: `Vite`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables**

   - Key: `VITE_API_BASE_URL`
   - Value: `https://kps4-backend.onrender.com` (your Render backend URL)

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Copy the deployment URL

### Step 3: Post-Deployment Verification

1. **Backend Test**

   ```bash
   curl https://your-backend-url/api/announcements
   ```

   Should return: `{"success":true,"data":[...]}`

2. **Frontend Test**

   - Open frontend URL in browser
   - Check that page loads without errors
   - Test navigation to different pages
   - Verify images load from Cloudinary

3. **Database Test**

   - Login with admin/admin123
   - Verify announcements display
   - Check event images load
   - Test media gallery

4. **Cross-Origin Test**
   - Open browser DevTools
   - Check Network tab for CORS errors
   - Verify API calls succeed

---

## Important URLs

### Development

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

### Production (After Deployment)

- **Frontend:** `https://your-vercel-url.vercel.app`
- **Backend:** `https://your-render-url.onrender.com`

---

## Troubleshooting Deployment

### 502 Bad Gateway Error

- Check backend logs in Render dashboard
- Verify environment variables are set correctly
- Check MongoDB connection string
- Ensure FRONTEND_URL is set to frontend URL

### CORS Errors in Browser

- Check CORS configuration in backend/server.js
- Verify FRONTEND_URL environment variable
- Clear browser cache
- Check browser console for exact error

### Images Not Loading

- Verify Cloudinary credentials
- Check image URLs in database
- Ensure CLOUDINARY_CLOUD_NAME is correct
- Test image URL directly in browser

### API 404 Errors

- Check API endpoint paths in frontend/src/config.js
- Verify backend is running
- Check VITE_API_BASE_URL in frontend .env
- Look at backend logs for errors

### Database Connection Failed

- Verify MongoDB URI format
- Ensure IP whitelist includes deployment server IPs
- Check database name is "kps4"
- Verify username/password is correct

---

## Database Seeding in Production

After initial deployment, seed the database:

```bash
# Option 1: Using SSH into Render
# Via Render dashboard → Shell

cd backend
npm run seed
```

Or manually create initial data via admin panel.

---

## Monitoring & Maintenance

### Regular Checks

- Monitor Render logs for errors
- Check Vercel deployment logs
- Monitor MongoDB Atlas for storage usage
- Monitor Cloudinary for API rate limits

### Backups

- Enable MongoDB Atlas automated backups
- Export critical data periodically
- Keep git history clean

### Updates

- Keep dependencies updated
- Monitor security advisories
- Test updates in development first
- Deploy critical patches immediately

---

## Support & Contact

- **School:** Vishwakarma Government Engineering College
- **Email:** est@vgecg.ac.in
- **Phone:** (079) 23293866

---

Last Updated: January 2024
