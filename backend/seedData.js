/* eslint-disable no-undef */
import mongoose from "mongoose";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI not found in .env file");
  process.exit(1);
}

// Connect to MongoDB with timeout handling
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  })
  .then(() => {
    console.log("✓ Connected to MongoDB");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  });

// Define Schemas
const AdminSchema = new mongoose.Schema({
  username: String,
  password: String,
});

const imageSchema = new mongoose.Schema({
  eventId: Number,
  year: Number,
  imageUrl: String,
  type: { type: String, enum: ["photo", "video"], default: "photo" },
  uploadedAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String,
});

const announcementSchema = new mongoose.Schema({
  message: { type: String, required: true },
  file: { type: String },
  fileType: { type: String },
  createdAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String,
});

const achievementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  text: { type: String, required: true },
  image: { type: String },
  createdAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String,
});

const mediaSchema = new mongoose.Schema({
  url: String,
  uploadedAt: { type: Date, default: Date.now },
  cloudinaryPublicId: String,
});

// Define Models
const Admin = mongoose.model("Admin", AdminSchema);
const EventImage = mongoose.model("EventImage", imageSchema);
const Announcement = mongoose.model("Announcement", announcementSchema);
const Achievement = mongoose.model("Achievement", achievementSchema);
const Media = mongoose.model("Media", mediaSchema);

// Seed Data
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Admin.deleteMany({});
    await EventImage.deleteMany({});
    await Announcement.deleteMany({});
    await Achievement.deleteMany({});
    await Media.deleteMany({});
    console.log("✓ Cleared existing data");

    // Seed Admin data
    const adminData = [
      {
        username: "admin",
        password: "admin123", // Note: In production, use hashed passwords
      },
      {
        username: "principal",
        password: "principal123",
      },
    ];
    await Admin.insertMany(adminData);
    console.log("✓ Admin data seeded");

    // Seed Event Images data
    const eventImagesData = [
      {
        eventId: 1,
        year: 2025,
        imageUrl:
          "https://res.cloudinary.com/dffkavugz/image/upload/v1757526878/cld-sample-4.jpg",
        type: "photo",
      },
      {
        eventId: 1,
        year: 2026,
        imageUrl: "https://via.placeholder.com/300x200?text=Science+Experiment",
        type: "photo",
      },
      {
        eventId: 2,
        year: 2025,
        imageUrl: "https://via.placeholder.com/300x200?text=Math+Lab+2024",
        type: "photo",
      },
      {
        eventId: 3,
        year: 2025,
        imageUrl: "https://via.placeholder.com/300x200?text=Sports+Event",
        type: "photo",
      },
      {
        eventId: 4,
        year: 2025,
        imageUrl: "https://via.placeholder.com/300x200?text=Cultural+Program",
        type: "photo",
      },
      {
        eventId: 1,
        year: 2023,
        imageUrl: "https://via.placeholder.com/300x200?text=Science+Lab+2023",
        type: "photo",
      },
      {
        eventId: 2,
        year: 2025,
        imageUrl: "https://via.placeholder.com/300x200?text=Math+Lab+2023",
        type: "photo",
      },
    ];
    await EventImage.insertMany(eventImagesData);
    console.log("✓ Event Images data seeded");

    // Seed Announcements data
    const announcementsData = [
      {
        message:
          "Annual Sports Day will be held on January 15, 2025. All students are requested to participate.",
        file: null,
        fileType: "text",
      },
      {
        message:
          "Mid-term exams will commence from February 1, 2025. Students are advised to prepare well.",
        file: null,
        fileType: "text",
      },
      {
        message:
          "New Computer Lab has been inaugurated. Students can now book their slots.",
        file: null,
        fileType: "text",
      },
      {
        message:
          "School will remain closed on January 26, 2025 (Republic Day).",
        file: null,
        fileType: "text",
      },
      {
        message:
          "Parent-Teacher Meeting scheduled for January 20, 2025 at 3:00 PM.",
        file: null,
        fileType: "text",
      },
    ];
    await Announcement.insertMany(announcementsData);
    console.log("✓ Announcements data seeded");

    // Seed Achievements data
    const achievementsData = [
      {
        title: "National Science Olympiad",
        text: "Congratulations to our students for winning the Gold medal in National Science Olympiad 2024.",
        image: "https://via.placeholder.com/300x200?text=Science+Olympiad",
      },
      {
        title: "Mathematics Championship",
        text: "Our school secured 2nd position in State Level Mathematics Championship.",
        image: "https://via.placeholder.com/300x200?text=Math+Championship",
      },
      {
        title: "Debate Competition",
        text: "Our debate team won first prize in the All India Debate Competition.",
        image: "https://via.placeholder.com/300x200?text=Debate+Trophy",
      },
      {
        title: "Sports Excellence",
        text: "Our basketball team emerged champions in the Inter-School Sports Tournament.",
        image: "https://via.placeholder.com/300x200?text=Sports+Trophy",
      },
      {
        title: "Academic Excellence",
        text: "100% pass rate in Class 10 with 15 students scoring above 95%.",
        image: "https://via.placeholder.com/300x200?text=Academic+Excellence",
      },
      {
        title: "Environmental Awareness",
        text: "Our school planted 500 trees as part of the Green School Initiative.",
        image: "https://via.placeholder.com/300x200?text=Tree+Planting",
      },
    ];
    await Achievement.insertMany(achievementsData);
    console.log("✓ Achievements data seeded");

    // Seed Media Gallery data
    const mediaData = [
      {
        url: "https://via.placeholder.com/400x300?text=School+Building",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Library",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Classroom",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Playground",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Computer+Lab",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Science+Lab",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Auditorium",
      },
      {
        url: "https://via.placeholder.com/400x300?text=Cafeteria",
      },
    ];
    await Media.insertMany(mediaData);
    console.log("✓ Media Gallery data seeded");

    console.log("\n✅ All data seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

// Run the seed function after connection is established
mongoose.connection.on("connected", () => {
  seedDatabase();
});

mongoose.connection.on("error", (error) => {
  console.error("❌ MongoDB connection error:", error.message);
  process.exit(1);
});
