const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');
const Video = require('../models/Video');
const cloudStorageService = require('./cloudStorageService');

class VideoProcessingService {
  async processVideo(videoId) {
    try {
      const video = await Video.findById(videoId);
      if (!video) throw new Error('Video not found');

      video.status = 'processing';
      await video.save();

      global.io.emit('video-progress', { videoId, progress: 10, status: 'processing' });

      const inputPath = path.join(__dirname, '../uploads', video.filename);
      const outputPath = path.join(__dirname, '../uploads', 'processed_' + video.filename);

      // Get video duration
      const duration = await this.getVideoDuration(inputPath);
      video.duration = duration;
      await video.save();

      global.io.emit('video-progress', { videoId, progress: 30, status: 'processing' });

      // Perform basic sensitivity check (placeholder - in real app, use AI/ML)
      const sensitivity = await this.checkSensitivity(inputPath);
      video.sensitivity = sensitivity;

      global.io.emit('video-progress', { videoId, progress: 50, status: 'processing' });

      // Compress video to multiple qualities
      await this.compressVideo(inputPath, outputPath);

      global.io.emit('video-progress', { videoId, progress: 80, status: 'processing' });

      // Upload processed video to cloud storage
      const cloudUrl = await cloudStorageService.uploadFile(outputPath, 'processed_' + video.filename);
      video.cloudUrl = cloudUrl;

      video.status = 'processed';
      video.processingProgress = 100;
      await video.save();

      global.io.emit('video-progress', { videoId, progress: 100, status: 'processed' });

    } catch (error) {
      console.error('Video processing error:', error);
      const video = await Video.findById(videoId);
      if (video) {
        video.status = 'failed';
        await video.save();
        global.io.emit('video-progress', { videoId, progress: 0, status: 'failed' });
      }
    }
  }

  getVideoDuration(inputPath) {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(inputPath, (err, metadata) => {
        if (err) reject(err);
        else resolve(metadata.format.duration);
      });
    });
  }

  checkSensitivity(inputPath) {
    return new Promise((resolve) => {
      // Placeholder: random classification
      // In production, integrate with content moderation API
      setTimeout(() => {
        resolve(Math.random() > 0.8 ? 'flagged' : 'safe');
      }, 2000);
    });
  }

  copyFile(source, destination) {
    return new Promise((resolve, reject) => {
      fs.copyFile(source, destination, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  compressVideo(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .videoCodec('libx264')
        .audioCodec('aac')
        .size('1280x720') // HD quality
        .videoBitrate('1000k')
        .audioBitrate('128k')
        .fps(30)
        .on('end', () => resolve())
        .on('error', (err) => reject(err))
        .save(outputPath);
    });
  }
}

module.exports = new VideoProcessingService();