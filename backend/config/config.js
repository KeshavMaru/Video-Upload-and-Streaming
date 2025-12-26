module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/videoapp',
  port: process.env.PORT || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  uploadDir: process.env.UPLOAD_DIR || './uploads'
};