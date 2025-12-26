import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { videoAPI } from '../services/api';

const VideoLibrary = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ 
    status: '', 
    sensitivity: '', 
    category: '',
    minSize: '',
    maxSize: '',
    minDuration: '',
    maxDuration: '',
    startDate: '',
    endDate: '',
    search: ''
  });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });

  useEffect(() => {
    fetchVideos();
  }, [filters, pagination.page]);

  const fetchVideos = async () => {
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        ...filters
      };
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === '') delete params[key];
      });
      const response = await videoAPI.getVideos(params);
      setVideos(response.data.videos);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Video Library</h2>

      <div style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Status:</label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All</option>
            <option value="uploaded">Uploaded</option>
            <option value="processing">Processing</option>
            <option value="processed">Processed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
        <div>
          <label>Sensitivity:</label>
          <select
            value={filters.sensitivity}
            onChange={(e) => handleFilterChange('sensitivity', e.target.value)}
          >
            <option value="">All</option>
            <option value="safe">Safe</option>
            <option value="flagged">Flagged</option>
          </select>
        </div>
        <div>
          <label>Category:</label>
          <input
            type="text"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            placeholder="Enter category"
          />
        </div>
        <div>
          <label>Search Title:</label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            placeholder="Search videos"
          />
        </div>
        <div>
          <label>Min Size (MB):</label>
          <input
            type="number"
            value={filters.minSize}
            onChange={(e) => handleFilterChange('minSize', e.target.value)}
            placeholder="0"
          />
        </div>
        <div>
          <label>Max Size (MB):</label>
          <input
            type="number"
            value={filters.maxSize}
            onChange={(e) => handleFilterChange('maxSize', e.target.value)}
            placeholder="100"
          />
        </div>
        <div>
          <label>Min Duration (sec):</label>
          <input
            type="number"
            value={filters.minDuration}
            onChange={(e) => handleFilterChange('minDuration', e.target.value)}
            placeholder="0"
          />
        </div>
        <div>
          <label>Max Duration (sec):</label>
          <input
            type="number"
            value={filters.maxDuration}
            onChange={(e) => handleFilterChange('maxDuration', e.target.value)}
            placeholder="3600"
          />
        </div>
        <div>
          <label>Start Date:</label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => handleFilterChange('startDate', e.target.value)}
          />
        </div>
        <div>
          <label>End Date:</label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => handleFilterChange('endDate', e.target.value)}
          />
        </div>
      </div>

      {videos.length === 0 ? (
        <p>No videos found.</p>
      ) : (
        <>
          <div className="video-grid">
            {videos.map(video => (
              <div key={video.id} className="card">
                <h4>{video.title}</h4>
                <p>Status: {video.status}</p>
                <p>Sensitivity: {video.sensitivity}</p>
                <p>Size: {(video.size / (1024 * 1024)).toFixed(2)} MB</p>
                {video.duration && <p>Duration: {Math.round(video.duration)}s</p>}
                {video.categories && video.categories.length > 0 && (
                  <p>Categories: {video.categories.join(', ')}</p>
                )}
                {video.status === 'processing' && (
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${video.processingProgress}%` }}
                    ></div>
                  </div>
                )}
                <Link to={`/video/${video.id}`}>View / Play</Link>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button
              className="btn"
              disabled={pagination.page === 1}
              onClick={() => handlePageChange(pagination.page - 1)}
            >
              Previous
            </button>
            <span style={{ margin: '0 1rem' }}>
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              className="btn"
              disabled={pagination.page === pagination.pages}
              onClick={() => handlePageChange(pagination.page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default VideoLibrary;