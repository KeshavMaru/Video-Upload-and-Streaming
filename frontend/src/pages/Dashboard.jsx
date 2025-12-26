import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { videoAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await videoAPI.getVideos({ limit: 5 });
      setVideos(response.data.videos);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome to your video management system, {user.email}!</p>

      {(user.role === 'editor' || user.role === 'admin') && (
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/upload" className="btn">Upload New Video</Link>
        </div>
      )}

      <h3>Recent Videos</h3>
      {videos.length === 0 ? (
        <p>No videos uploaded yet.</p>
      ) : (
        <div className="video-grid">
          {videos.map(video => (
            <div key={video.id} className="card">
              <h4>{video.title}</h4>
              <p>Status: {video.status}</p>
              <p>Sensitivity: {video.sensitivity}</p>
              {video.status === 'processing' && (
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${video.processingProgress}%` }}
                  ></div>
                </div>
              )}
              <Link to={`/video/${video.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <Link to="/videos">View All Videos</Link>
      </div>
    </div>
  );
};

export default Dashboard;