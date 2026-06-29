// Configuration file for API endpoints and other constants
const config = {
  // API base URL - change this for different environments
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL,

  // File upload endpoints
  UPLOADS_URL: import.meta.env.VITE_API_BASE_URL,

  // API endpoints
  ENDPOINTS: {
    ADMIN_LOGIN: "/api/admin/login",
    EVENTS: "/api/events",
    ANNOUNCEMENTS: "/api/announcement",
    ACHIEVEMENTS: "/api/achievements",
    MEDIA: "/api/media",
  },

  // File size limits (in bytes)
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB

  // Supported file types
  SUPPORTED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/gif", "image/webp"],
  SUPPORTED_VIDEO_TYPES: ["video/mp4", "video/avi", "video/mov", "video/wmv"],
  SUPPORTED_DOCUMENT_TYPES: [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

export default config;
