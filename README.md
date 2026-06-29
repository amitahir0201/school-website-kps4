# KPS4 - School Website Project

A modern, full-stack web application for school management and information system, built with React, Node.js/Express, and MongoDB.

## Project Structure

```
KPS4/
├── backend/                 # Node.js/Express API server
│   ├── server.js           # Main Express server
│   ├── seedData.js         # Database seeding script
│   ├── package.json        # Backend dependencies
│   ├── .env.development    # Development environment variables
│   ├── .env.production     # Production environment variables
│   └── .gitignore          # Git ignore rules
│
├── frontend/               # React Vite application
│   ├── src/               # React components and pages
│   │   ├── main.jsx       # Entry point
│   │   ├── App.jsx        # Main app component
│   │   ├── config.js      # API configuration
│   │   ├── navbar.jsx     # Navigation component
│   │   ├── footer.jsx     # Footer component
│   │   ├── eventmain.jsx  # Event gallery page
│   │   ├── MediaGallery.jsx # Media gallery page
│   │   └── ...other pages
│   ├── public/            # Static assets
│   ├── package.json       # Frontend dependencies
│   ├── vite.config.js     # Vite configuration
│   ├── tailwind.config.js # Tailwind CSS config
│   ├── postcss.config.js  # PostCSS config
│   ├── .env.example       # Environment variable example
│   └── .gitignore         # Git ignore rules
│
├── README.md              # This file
└── .gitignore            # Root level git ignore

```

## Tech Stack

### Backend

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Atlas)
- **Authentication:** JWT (JSON Web Tokens)
- **Image Hosting:** Cloudinary
- **File Upload:** Multer
- **Environment:** dotenv

### Frontend

- **Framework:** React 18.2
- **Build Tool:** Vite 4.5.14
- **Styling:** Tailwind CSS v4
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Icons:** FontAwesome

## Features

### Backend API Endpoints

#### Authentication

- `POST /api/admin/login` - Admin login with JWT token

#### Event Images

- `GET /api/event-images` - Get all event images
- `GET /api/event-images/:eventId` - Get images for specific event
- `POST /api/event-images` - Upload event image (admin only)

#### Announcements

- `GET /api/announcements` - Get all announcements
- `POST /api/announcements` - Create announcement (admin only)
- `PUT /api/announcements/:id` - Update announcement (admin only)
- `DELETE /api/announcements/:id` - Delete announcement (admin only)

#### Achievements

- `GET /api/achievements` - Get all achievements
- `POST /api/achievements` - Create achievement (admin only)

#### Media Gallery

- `GET /api/media` - Get all media items
- `POST /api/media` - Upload media item (admin only)

### Frontend Pages

- **Home** - Landing page with event slider
- **Events** - Event gallery with year filtering
- **Announcements** - School announcements
- **Achievements** - School achievements showcase
- **About Us** - School information
- **Media Gallery** - Photo and video gallery
- **Admin Panel** - Admin dashboard (login required)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account
- Cloudinary account

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd KPS4
   ```

2. **Install Backend Dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

#### Backend (.env files)

Create `backend/.env.development` for development:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kps4?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=1h
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Create `backend/.env.production` for production:

```env
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
JWT_EXPIRE=1h
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
FRONTEND_URL=your_production_frontend_url
PORT=5000
```

#### Frontend (.env)

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

For production, update the API base URL to your production backend.

### Running the Application

#### Development Mode

**Terminal 1 - Start Backend:**

```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Start Frontend:**

```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

#### Production Build

**Build Frontend:**

```bash
cd frontend
npm run build
# Creates optimized build in dist/
```

**Start Backend (Production):**

```bash
cd backend
npm start
```

### Database Setup

Seed initial data to MongoDB:

```bash
cd backend
npm run seed
```

This will populate the database with:

- Admin users (admin/admin123, principal/principal123)
- Sample event images
- Sample announcements
- Sample achievements
- Sample media gallery items

## Deployment

### Hosting Render (Backend)

1. Push code to GitHub
2. Create account on [Render.com](https://render.com)
3. Create new Web Service
4. Connect GitHub repository
5. Set environment variables in Render dashboard
6. Deploy

### Hosting Vercel (Frontend)

1. Build frontend locally or let Vercel build it
2. Create account on [Vercel.com](https://vercel.com)
3. Import GitHub repository
4. Set environment variables:
   - `VITE_API_BASE_URL` = Your Render backend URL
5. Deploy

## API Response Format

All API responses follow this format:

**Success:**

```json
{
  "success": true,
  "data": {
    /* response data */
  }
}
```

**Error:**

```json
{
  "success": false,
  "message": "Error message",
  "error": {
    /* error details */
  }
}
```

## Authentication

- JWT tokens are valid for 1 hour
- Include token in Authorization header: `Authorization: Bearer <token>`
- Admin login returns JWT token that must be used for admin-only endpoints

## Database Models

### Admin

```javascript
{
  username: String (unique),
  password: String (hashed),
  email: String
}
```

### EventImage

```javascript
{
  eventId: String,
  eventName: String,
  year: Number,
  imageUrl: String (Cloudinary URL),
  videoUrl: String (optional),
  description: String,
  createdAt: Date
}
```

### Announcement

```javascript
{
  title: String,
  content: String,
  date: Date,
  priority: String (high/medium/low)
}
```

### Achievement

```javascript
{
  title: String,
  description: String,
  date: Date,
  category: String
}
```

### Media

```javascript
{
  title: String,
  url: String (Cloudinary URL),
  type: String (photo/video),
  date: Date
}
```

## Troubleshooting

### CSS not loading

- Clear browser cache
- Rebuild frontend: `npm run build`
- Restart dev server

### API 404 errors

- Ensure backend is running on port 5000
- Check `VITE_API_BASE_URL` in frontend .env
- Verify MongoDB connection string

### Image upload errors

- Check Cloudinary credentials
- Ensure JWT token is valid
- Verify file size limits

### Database connection issues

- Verify MongoDB URI includes database name "kps4"
- Check IP whitelist in MongoDB Atlas
- Ensure network access is enabled

## Team Members

- **Purv**
- **Amit Ahir**
- **Deep**
- **Nischal**
- **Dhruvil**

## License

This project is owned by Vishwakarma Government Engineering College, Ahmedabad.

## Contact

For questions or support:

- Email: est@vgecg.ac.in
- Phone: (079) 23293866
- Address: Nr. Visat three roads, Sabarmati–Koba highway, Chandkheda, Ahmedabad-382424

## Future Enhancements

- [ ] Multi-language support
- [ ] Student portal
- [ ] Online admission system
- [ ] Class schedule management
- [ ] Staff directory
- [ ] Exam results management
- [ ] Feedback system
- [ ] Mobile app
