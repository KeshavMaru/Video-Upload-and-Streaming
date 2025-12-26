const express = require('express');
const videoController = require('../controllers/videoController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.use(authenticate);

router.post('/upload', authorize('editor', 'admin'), upload.single('video'), videoController.uploadVideo);
router.get('/', videoController.getVideos);
router.get('/:id', videoController.getVideo);
router.get('/:id/stream', videoController.streamVideo);

module.exports = router;