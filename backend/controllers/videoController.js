const Video = require('../models/Video');
const videoProcessingService = require('../services/videoProcessing');
const cacheService = require('../services/cacheService');

exports.uploadVideo = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  try {
    const video = new Video({
      title: req.body.title || req.file.originalname,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimeType: req.file.mimetype,
      categories: req.body.categories ? req.body.categories.split(',').map(c => c.trim()) : [],
      user: req.user._id
    });

    await video.save();

    // Start async processing
    setImmediate(() => {
      videoProcessingService.processVideo(video._id);
    });

    res.status(201).json({
      message: 'Video uploaded successfully',
      video: {
        id: video._id,
        title: video.title,
        status: video.status,
        size: video.size
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed' });
  }
};

exports.getVideos = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      sensitivity, 
      category,
      minSize,
      maxSize,
      minDuration,
      maxDuration,
      startDate,
      endDate,
      search
    } = req.query;

    // Create cache key from query parameters
    const cacheKey = `videos_${req.user._id}_${JSON.stringify(req.query)}`;
    const cachedResult = cacheService.get(cacheKey);
    if (cachedResult) {
      return res.json(cachedResult);
    }

    const query = { user: req.user._id };

    if (status) query.status = status;
    if (sensitivity) query.sensitivity = sensitivity;
    if (category) query.categories = { $in: [category] };
    if (minSize || maxSize) {
      query.size = {};
      if (minSize) query.size.$gte = parseInt(minSize);
      if (maxSize) query.size.$lte = parseInt(maxSize);
    }
    if (minDuration || maxDuration) {
      query.duration = {};
      if (minDuration) query.duration.$gte = parseInt(minDuration);
      if (maxDuration) query.duration.$lte = parseInt(maxDuration);
    }
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const videos = await Video.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Video.countDocuments(query);

    const result = {
      videos: videos.map(v => ({
        id: v._id,
        title: v.title,
        status: v.status,
        sensitivity: v.sensitivity,
        processingProgress: v.processingProgress,
        size: v.size,
        duration: v.duration,
        categories: v.categories,
        createdAt: v.createdAt
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };

    // Cache the result
    cacheService.set(cacheKey, result);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getVideo = async (req, res) => {
  try {
    const video = await Video.findOne({ _id: req.params.id, user: req.user._id });
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    res.json({
      video: {
        id: video._id,
        title: video.title,
        filename: video.filename,
        status: video.status,
        sensitivity: video.sensitivity,
        processingProgress: video.processingProgress,
        size: video.size,
        duration: video.duration,
        createdAt: video.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.streamVideo = async (req, res) => {
  try {
    const video = await Video.findOne({ _id: req.params.id, user: req.user._id });
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    // If video is stored in cloud, redirect to cloud URL
    if (video.cloudUrl) {
      return res.redirect(video.cloudUrl);
    }

    // Local streaming fallback
    const path = require('path');
    const fs = require('fs');
    const filePath = path.join(__dirname, '../uploads', video.filename);

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(filePath, { start, end });

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': video.mimeType,
      });

      file.pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Length': fileSize,
        'Content-Type': video.mimeType,
      });

      fs.createReadStream(filePath).pipe(res);
    }
  } catch (error) {
    res.status(500).json({ message: 'Streaming error' });
  }
};