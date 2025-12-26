# Video Upload, Processing, and Streaming Application

> A production-grade, enterprise-ready video management platform with advanced filtering, real-time processing, and cloud-native architecture.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8+-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#overview)
- [Core Features](#core-features)
- [Stretch Goals](#stretch-goals)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [User Roles & Permissions](#user-roles--permissions)
- [Video Processing Pipeline](#video-processing-pipeline)
- [Deployment](#deployment)
- [Performance Optimization](#performance-optimization)
- [Security](#security)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

This application provides a complete video management solution designed for SaaS environments. It supports secure video uploads, automated processing, real-time progress tracking, and high-performance streaming with enterprise-grade features like role-based access control, advanced filtering, and cloud storage integration.

### Key Capabilities

- **Multi-tenant Architecture**: Complete user isolation with role-based permissions
- **Real-time Processing**: Asynchronous video processing with live progress updates
- **Advanced Streaming**: HTTP range request support for efficient video delivery
- **Content Moderation**: Built-in sensitivity classification system
- **Cloud-Native**: Configurable cloud storage and CDN integration
- **Performance Optimized**: Caching, compression, and intelligent resource management

## ✨ Core Features

### Authentication & Authorization
- JWT-based authentication with secure token management
- Role-based access control (Viewer, Editor, Admin)
- Multi-tenant data isolation
- Password hashing with bcrypt
- Session management with automatic logout

### Video Management
- Secure file upload with comprehensive validation
- Support for multiple video formats (MP4, AVI, MOV, WMV, FLV, MKV)
- File size limits and type restrictions
- Metadata extraction and storage
- Custom categorization system

### Real-time Processing
- Asynchronous video processing using FFmpeg
- Live progress updates via Socket.io
- Background job processing without blocking UI
- Error handling and recovery mechanisms

### Advanced Streaming
- HTTP range request support for seeking
- Chunked streaming for large files
- Optimized video compression (HD quality)
- Cloud storage integration for global delivery

### Content Safety
- Automated sensitivity classification
- Content flagging system
- Admin review capabilities
- Extensible for AI/ML integration

## 🚀 Stretch Goals (Implemented)

### Advanced Filtering System
- **Content-Based Filtering**: Filter by safety status and categories
- **Metadata Filtering**: Date ranges, file size ranges, duration ranges
- **Text Search**: Full-text search in video titles
- **Multi-criteria Filtering**: Combine multiple filters simultaneously

### Performance Optimization
- **Video Compression**: Automatic FFmpeg transcoding to optimized formats
- **Intelligent Caching**: 5-minute TTL caching for API responses
- **Cloud Storage Integration**: AWS S3, Azure Blob Storage, Google Cloud Storage
- **CDN Support**: Global content delivery network integration

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js 18+ LTS
- **Framework**: Express.js with middleware architecture
- **Database**: MongoDB 8+ with Mongoose ODM
- **Authentication**: JWT with bcrypt password hashing
- **File Upload**: Multer with validation
- **Real-time**: Socket.io for live updates
- **Video Processing**: FFmpeg with fluent-ffmpeg
- **Cloud Storage**: Configurable providers (AWS S3, Azure, GCP)

### Frontend
- **Framework**: React 18+ with Vite build tool
- **State Management**: Context API with custom hooks
- **HTTP Client**: Axios with interceptors
- **Real-time**: Socket.io client
- **Styling**: CSS Modules with responsive design
- **Routing**: React Router v6

### DevOps & Tools
- **Process Management**: PM2 for production
- **Containerization**: Docker support
- **API Testing**: Postman collections
- **Code Quality**: ESLint, Prettier
- **Version Control**: Git with conventional commits

## 🏗 Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React SPA     │    │   Express API   │    │   MongoDB       │
│                 │    │                 │    │                 │
│ • Pages         │◄──►│ • Routes        │◄──►│ • Users         │
│ • Components    │    │ • Controllers   │    │ • Videos        │
│ • Context       │    │ • Services      │    │ • Categories    │
│ • Services      │    │ • Middleware    │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Cloud Storage │
                    │                 │
                    │ • AWS S3        │
                    │ • Azure Blob    │
                    │ • Google Cloud  │
                    └─────────────────┘
```

### Directory Structure

```
video-app/
├── backend/
│   ├── config/           # Environment configuration
│   ├── controllers/      # Route handlers & business logic
│   ├── middleware/       # Auth, validation, error handling
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API route definitions
│   ├── services/        # External integrations
│   ├── uploads/         # Temporary file storage
│   ├── utils/           # Helper functions
│   ├── server.js        # Application entry point
│   └── package.json
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React context providers
│   │   ├── pages/       # Page components
│   │   ├── services/    # API integration
│   │   ├── App.jsx      # Main application
│   │   └── main.jsx     # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docs/                # Documentation
├── .gitignore
└── README.md
```

## 📋 Prerequisites

### System Requirements
- **Node.js**: 18.0.0 or higher
- **MongoDB**: 8.0 or higher (local or Atlas)
- **FFmpeg**: Latest version for video processing
- **Git**: For version control

### Development Tools
- **VS Code**: Recommended IDE
- **Postman**: API testing
- **MongoDB Compass**: Database management

### Optional (for full functionality)
- **AWS CLI**: For S3 integration
- **Azure CLI**: For Blob Storage
- **Google Cloud SDK**: For GCS

## 🚀 Installation

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/video-app.git
cd video-app
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Database Setup
```bash
# Ensure MongoDB is running
mongod --version

# Or use MongoDB Atlas (recommended for production)
# Update MONGODB_URI in .env
```

### 5. FFmpeg Installation
```bash
# Windows (Chocolatey)
choco install ffmpeg

# macOS (Homebrew)
brew install ffmpeg

# Ubuntu/Debian
sudo apt install ffmpeg

# Verify installation
ffmpeg -version
```

## ⚙️ Configuration

### Environment Variables

Create `.env` file in backend directory:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/videoapp

# Authentication
JWT_SECRET=your-super-secure-jwt-secret-key-change-in-production

# Frontend
FRONTEND_URL=http://localhost:3000

# Cloud Storage (optional)
CLOUD_STORAGE_PROVIDER=local  # aws, azure, gcp, local
CLOUD_STORAGE_BUCKET=videos
CDN_URL=https://cdn.example.com

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=104857600  # 100MB in bytes

# Cache
CACHE_TTL=300000  # 5 minutes in milliseconds
```

### Cloud Storage Setup

#### AWS S3
```env
CLOUD_STORAGE_PROVIDER=aws
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
CLOUD_STORAGE_BUCKET=your-bucket-name
```

#### Azure Blob Storage
```env
CLOUD_STORAGE_PROVIDER=azure
AZURE_STORAGE_ACCOUNT=your-account
AZURE_STORAGE_KEY=your-key
CLOUD_STORAGE_BUCKET=your-container
```

#### Google Cloud Storage
```env
CLOUD_STORAGE_PROVIDER=gcp
GOOGLE_CLOUD_PROJECT=your-project
GOOGLE_CLOUD_KEY_FILE=path/to/key.json
CLOUD_STORAGE_BUCKET=your-bucket
```

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "role": "editor"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "email": "user@example.com",
    "role": "editor"
  }
}
```

#### POST /api/auth/login
Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

#### GET /api/auth/profile
Get current user profile information.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

### Video Management Endpoints

#### POST /api/videos/upload
Upload and initiate processing of video files.

**Headers:**
```
Authorization: Bearer <jwt-token>
Content-Type: multipart/form-data
```

**Form Data:**
- `video`: Video file (MP4, AVI, MOV, WMV, FLV, MKV)
- `title`: Video title (required)
- `categories`: Comma-separated categories (optional)

**Response:**
```json
{
  "message": "Video uploaded successfully",
  "video": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "title": "Sample Video",
    "status": "uploaded"
  }
}
```

#### GET /api/videos
Retrieve paginated list of user's videos with advanced filtering.

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by processing status
- `sensitivity`: Filter by content safety
- `category`: Filter by category
- `minSize`: Minimum file size (bytes)
- `maxSize`: Maximum file size (bytes)
- `minDuration`: Minimum duration (seconds)
- `maxDuration`: Maximum duration (seconds)
- `startDate`: Start date filter (YYYY-MM-DD)
- `endDate`: End date filter (YYYY-MM-DD)
- `search`: Text search in titles

**Response:**
```json
{
  "videos": [
    {
      "id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "title": "Sample Video",
      "status": "processed",
      "sensitivity": "safe",
      "size": 52428800,
      "duration": 120.5,
      "categories": ["tutorial", "gaming"],
      "createdAt": "2025-12-26T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

#### GET /api/videos/:id
Get detailed information about a specific video.

#### GET /api/videos/:id/stream
Stream video content with range request support.

### Socket.io Events

#### Client Events
- **Connection**: Automatic connection on page load
- **Disconnect**: Automatic cleanup on page unload

#### Server Events
- **video-progress**: Real-time processing updates
  ```json
  {
    "videoId": "64f1a2b3c4d5e6f7g8h9i0j1",
    "progress": 75,
    "status": "processing"
  }
  ```

## 👥 User Roles & Permissions

### Viewer Role
- **Permissions**: Read-only access
- **Capabilities**:
  - View video library
  - Stream processed videos
  - Filter and search videos
- **Restrictions**: Cannot upload or modify content

### Editor Role
- **Permissions**: Content creation and management
- **Capabilities**:
  - All viewer permissions
  - Upload videos
  - Manage own videos
  - Add categories
- **Restrictions**: Cannot manage other users' content

### Admin Role
- **Permissions**: Full system access
- **Capabilities**:
  - All editor permissions
  - Manage all users' content
  - System configuration
  - User management
- **Restrictions**: None (full access)

## 🔄 Video Processing Pipeline

1. **Upload & Validation**
   - File type and size validation
   - Metadata extraction
   - Database record creation

2. **Async Processing Queue**
   - Background job initiation
   - Progress tracking via Socket.io

3. **Metadata Extraction**
   - Duration calculation using FFmpeg
   - Technical metadata storage

4. **Content Analysis**
   - Sensitivity classification
   - Category processing
   - Quality assessment

5. **Video Optimization**
   - FFmpeg transcoding to HD
   - Compression optimization
   - Format standardization

6. **Cloud Storage**
   - Upload to configured provider
   - CDN integration
   - Public URL generation

7. **Completion & Notification**
   - Status update
   - Cache invalidation
   - User notification

## 🚀 Deployment

### Local Development
```bash
# Backend
cd backend && npm run dev

# Frontend
cd frontend && npm run dev
```

### Production Deployment

#### Backend (Recommended: Railway)
```bash
# Build and deploy
npm run build
# Follow Railway deployment guide
```

#### Frontend (Recommended: Vercel)
```bash
# Deploy to Vercel
npm run build
vercel --prod
```

#### Docker Deployment
```dockerfile
# Dockerfile for backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Setup
```bash
# Production environment variables
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production-secret-key
CLOUD_STORAGE_PROVIDER=aws
```

## ⚡ Performance Optimization

### Video Processing
- **Compression**: Automatic HD transcoding
- **Format**: H.264/AAC optimization
- **Quality**: 1280x720 resolution
- **Bitrate**: Adaptive encoding

### Caching Strategy
- **API Responses**: 5-minute TTL
- **Cache Keys**: User-specific + query-based
- **Invalidation**: Automatic on updates

### Database Optimization
- **Indexing**: Optimized queries
- **Pagination**: Efficient data loading
- **Connection Pooling**: MongoDB driver optimization

### CDN Integration
- **Global Delivery**: Reduced latency
- **Caching**: Edge location optimization
- **Failover**: Automatic provider switching

## 🔒 Security

### Authentication
- JWT tokens with expiration
- Password hashing (bcrypt, 12 rounds)
- Secure token storage
- Automatic logout on expiration

### Authorization
- Role-based access control
- Route-level middleware
- Data isolation per user
- Permission validation

### Data Protection
- Input sanitization
- SQL injection prevention
- XSS protection
- CSRF mitigation

### File Security
- File type validation
- Size limits enforcement
- Secure upload paths
- Virus scanning integration points

## 🔧 Troubleshooting

### Common Issues

#### MongoDB Connection Failed
```bash
# Check MongoDB status
mongod --version
sudo systemctl status mongod

# Verify connection string
mongosh "mongodb://localhost:27017/videoapp"
```

#### FFmpeg Not Found
```bash
# Install FFmpeg
# Windows: choco install ffmpeg
# macOS: brew install ffmpeg
# Linux: sudo apt install ffmpeg

# Verify installation
ffmpeg -version
```

#### Upload Fails
- Check file size limits (100MB default)
- Verify supported formats
- Check network connectivity
- Review server logs

#### Streaming Issues
- Verify video processing completion
- Check cloud storage configuration
- Test range request support
- Review browser console

### Debug Mode
```bash
# Enable debug logging
DEBUG=* npm run dev

# Check application logs
tail -f logs/app.log
```

### Performance Issues
- Monitor MongoDB performance
- Check cache hit rates
- Review FFmpeg processing times
- Analyze network latency

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

### Development Guidelines
- Follow ESLint configuration
- Write comprehensive tests
- Update documentation
- Use conventional commit messages
- Maintain code coverage > 80%

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- FFmpeg for video processing capabilities
- Socket.io for real-time communication
- MongoDB for flexible data storage
- React ecosystem for robust frontend development

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the troubleshooting section
- Review API documentation
- Join our community discussions

---

**Built with ❤️ for the modern web**