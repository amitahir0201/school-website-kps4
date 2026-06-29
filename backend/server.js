/* eslint-disable no-undef */
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

// Load environment variables
dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173"; // Default Vite dev server port

// CORS configuration
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const SECRET_KEY =
  process.env.JWT_SECRET || "fallback_secret_change_in_production";

app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Use memory storage for multer (temporary storage before Cloudinary upload)
const upload = multer({ storage: multer.memoryStorage() });

// Helper function to upload to Cloudinary
const uploadToCloudinary = async (file, folder = "") => {
  try {
    const b64 = Buffer.from(file.buffer).toString("base64");
    const dataURI = `data:${file.mimetype};base64,${b64}`;
    const result = await cloudinary.uploader.upload(dataURI, {
      resource_type: "auto",
      folder: folder,
    });
    return result; // Return the full result object for access to public_id
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw error;
  }
};

// JWT verification middleware for admin routes
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "Authorization header missing" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token missing" });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.adminId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

const AdminSchema = new mongoose.Schema({
  username: String,
  password: String,
});

const Admin = mongoose.model("Admin", AdminSchema);

// Event Image Schema
const imageSchema = new mongoose.Schema({
  eventId: Number,
  year: Number,
  imageUrl: String, // Cloudinary URL
  type: { type: String, enum: ["photo", "video"], default: "photo" },
  uploadedAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String, // Store Cloudinary public ID for deletion
});

const EventImage = mongoose.model("EventImage", imageSchema);

// Announcement Schema
const announcementSchema = new mongoose.Schema({
  message: { type: String, required: true },
  file: { type: String }, // Cloudinary URL
  fileType: { type: String }, // image or pdf for easy handling
  createdAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String, // Store Cloudinary public ID for deletion
});

const Announcement = mongoose.model("Announcement", announcementSchema);

const achievementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  text: { type: String, required: true },
  image: { type: String }, // Cloudinary URL
  createdAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String, // Store Cloudinary public ID for deletion
});
const Achievement = mongoose.model("Achievement", achievementSchema);

// Media Gallery Schema
const mediaSchema = new mongoose.Schema({
  url: String, // Cloudinary URL
  uploadedAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String, // Store Cloudinary public ID for deletion
});
const Media = mongoose.model("Media", mediaSchema);

// Admin Login
app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin || password !== admin.password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  const token = jwt.sign({ id: admin._id }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ message: "Login successful", token });
});

// Get Admin Dashboard Data (Admin only)
app.get("/api/admin", verifyAdmin, async (req, res) => {
  try {
    const stats = {
      totalAnnouncements: await Announcement.countDocuments(),
      totalAchievements: await Achievement.countDocuments(),
      totalMedia: await Media.countDocuments(),
      totalEvents: await EventImage.countDocuments(),
    };
    res.json(stats);
  } catch (err) {
    console.error("Error fetching admin data:", err);
    res.status(500).json({ message: "Failed to fetch admin data" });
  }
});

// Upload Image/Video for Event (Admin only)
app.post("/api/events/:eventId", upload.single("media"), async (req, res) => {
  const eventId = parseInt(req.params.eventId);
  const { year, type } = req.body;

  try {
    const result = await uploadToCloudinary(req.file, "events");
    const newMedia = await EventImage.create({
      eventId,
      year: parseInt(year),
      type: type || "photo",
      imageUrl: result.secure_url,
      cloudinaryPublicId: result.public_id,
    });
    res.json({ message: "Media uploaded", media: newMedia });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Failed to upload media" });
  }
});

// Fetch Event Images and Videos separately by Year and Event ID
app.get("/api/events/:year/:eventId", async (req, res) => {
  const eventId = parseInt(req.params.eventId);
  const year = parseInt(req.params.year);

  try {
    const images = await EventImage.find({ eventId, year, type: "photo" });
    const videos = await EventImage.find({ eventId, year, type: "video" });

    res.json({
      images: images.map(({ _id, imageUrl }) => ({ _id, imageUrl })),
      videos: videos.map(({ _id, imageUrl }) => ({ _id, imageUrl })),
    });
  } catch (err) {
    console.error("Error fetching event media:", err);
    res.status(500).json({ message: "Failed to fetch event media" });
  }
});
// ✅ Get one recent photo per event (max 10 unique events)
app.get("/api/events/recent-images", async (req, res) => {
  try {
    // Fetch all photos sorted by upload date descending
    const photos = await EventImage.find({ type: "photo" }).sort({
      uploadedAt: -1,
    });

    const seenEvents = new Set();
    const uniquePhotos = [];

    for (const photo of photos) {
      if (!seenEvents.has(photo.eventId)) {
        seenEvents.add(photo.eventId);
        uniquePhotos.push({
          eventId: photo.eventId,
          imageUrl: photo.imageUrl,
          eventName: `Event ${photo.eventId}`,
          uploadedAt: photo.uploadedAt,
        });
      }
      if (uniquePhotos.length >= 10) break; // limit to max 10 events
    }

    res.json(uniquePhotos);
  } catch (err) {
    console.error("Error fetching recent images:", err);
    res.status(500).json({ message: "Failed to fetch recent images" });
  }
});

// Delete Media (Admin only)
app.delete("/api/events/media/:mediaId", verifyAdmin, async (req, res) => {
  try {
    const mediaId = req.params.mediaId;
    const media = await EventImage.findById(mediaId);
    if (!media) {
      return res.status(404).json({ message: "Media not found" });
    }

    // Delete from Cloudinary
    if (media.cloudinaryPublicId) {
      await cloudinary.uploader.destroy(media.cloudinaryPublicId);
    }

    // Delete from DB
    await EventImage.findByIdAndDelete(mediaId);

    res.json({ message: "Media deleted successfully" });
  } catch (err) {
    console.error("Delete media error:", err);
    res.status(500).json({ message: "Failed to delete media" });
  }
});

app.post("/api/announcement", upload.single("file"), async (req, res) => {
  try {
    const { message } = req.body;
    let fileUrl = null;
    let cloudinaryPublicId = null;
    const fileType = req.file ? req.file.mimetype : null;

    if (!message || message.trim() === "") {
      return res.status(400).json({ message: "Message cannot be empty" });
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file, "announcements");
      fileUrl = result.secure_url;
      cloudinaryPublicId = result.public_id;
    }

    const newAnnouncement = await Announcement.create({
      message,
      file: fileUrl,
      fileType,
      cloudinaryPublicId,
    });

    res.status(201).json({
      message: "Announcement saved",
      data: newAnnouncement,
    });
  } catch (err) {
    console.error("Error posting announcement:", err);
    res.status(500).json({ message: "Failed to post announcement" });
  }
});

app.get("/api/announcement", async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    res.json(announcements);
  } catch (err) {
    console.error("Error fetching announcements:", err);
    res.status(500).json({ message: "Failed to fetch announcements" });
  }
});

// Media Gallery and Achievements (unchanged)...
app.post("/api/achievements", upload.single("image"), async (req, res) => {
  try {
    const { title, text } = req.body;
    let imageUrl = null;
    let cloudinaryPublicId = null;

    if (!title || !text) {
      return res.status(400).json({ message: "Title and text are required" });
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file, "achievements");
      imageUrl = result.secure_url;
      cloudinaryPublicId = result.public_id;
    }

    const newAchievement = new Achievement({
      title,
      text,
      image: imageUrl,
      cloudinaryPublicId,
    });

    await newAchievement.save();
    res.status(201).json({ message: "Achievement submitted successfully" });
  } catch (err) {
    console.error("Error saving achievement:", err);
    res.status(500).json({ message: "Failed to submit achievement" });
  }
});

app.get("/api/achievements", async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({ createdAt: -1 });
    res.json(achievements);
  } catch (err) {
    console.error("Error fetching achievements:", err);
    res.status(500).json({ message: "Failed to fetch achievements" });
  }
});

app.get("/api/achievements/latest", async (req, res) => {
  try {
    const latestAchievement = await Achievement.find()
      .sort({ createdAt: -1 }) // newest first
      .limit(1); // only last added
    res.json(latestAchievement[0] || {}); // return single object
  } catch (err) {
    console.error("Error fetching latest achievement:", err);
    res.status(500).json({ message: "Failed to fetch latest achievement" });
  }
});

// Media Gallery

// ✅ Upload Media Images
app.post("/api/media", upload.array("files", 10), async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const uploadedFiles = await Promise.all(
      files.map(async (file) => {
        const result = await uploadToCloudinary(file, "media");
        return {
          url: result.secure_url,
          cloudinaryPublicId: result.public_id,
        };
      })
    );

    const savedFiles = await Media.insertMany(uploadedFiles);

    res
      .status(201)
      .json({ message: "Files uploaded successfully", files: savedFiles });
  } catch (err) {
    console.error("Media upload error:", err);
    res.status(500).json({ message: "Failed to upload media" });
  }
});

// ✅ Get All Media Files
app.get("/api/media", async (req, res) => {
  try {
    const media = await Media.find().sort({ uploadedAt: -1 });
    res.json(media);
  } catch (err) {
    console.error("Error fetching media:", err);
    res.status(500).json({ message: "Failed to fetch media" });
  }
});

// API health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

app.listen(PORT, () => {
  console.log(`✅ Backend API running at http://localhost:${PORT}`);
  console.log(
    `👉 Frontend should be running at ${
      process.env.FRONTEND_URL || "http://localhost:5173"
    }`
  );
});
