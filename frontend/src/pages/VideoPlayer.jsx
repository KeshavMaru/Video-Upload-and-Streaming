import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { videoAPI } from '../services/api';

const VideoPlayer = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchVideo();
  }, [id]);

  const fetchVideo = async () => {
    try {
      const response = await videoAPI.getVideo(id);
      setVideo(response.data.video);
    } catch (error) {
      setError('Failed to load video');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!video) return <div>Video not found</div>;

  const streamUrl = videoAPI.streamVideo(id);

  return (
    <div>
      <h2>{video.title}</h2>
      <div className="card">
        <p><strong>Status:</strong> {video.status}</p>
        <p><strong>Sensitivity:</strong> {video.sensitivity}</p>
        <p><strong>Size:</strong> {(video.size / (1024 * 1024)).toFixed(2)} MB</p>
        {video.duration && <p><strong>Duration:</strong> {Math.round(video.duration)} seconds</p>}
        <p><strong>Uploaded:</strong> {new Date(video.createdAt).toLocaleDateString()}</p>
      </div>

      {video.status === 'processed' && (
        <div style={{ marginTop: '2rem' }}>
          <video
            className="video-player"
            controls
            preload="metadata"
          >
            <source src={streamUrl} type={video.mimeType} />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {video.status === 'processing' && (
        <div className="card">
          <p>Video is still processing...</p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${video.processingProgress}%` }}
            ></div>
          </div>
          <p>{video.processingProgress}% complete</p>
        </div>
      )}

      {video.status === 'failed' && (
        <div className="error">
          Video processing failed. Please try uploading again.
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;