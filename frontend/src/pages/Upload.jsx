import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { videoAPI } from '../services/api';
import io from 'socket.io-client';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [categories, setCategories] = useState('');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const socket = io();

    socket.on('video-progress', (data) => {
      setProgress(prev => ({ ...prev, [data.videoId]: data }));
    });

    return () => socket.disconnect();
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const allowedTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/wmv', 'video/flv', 'video/mkv'];
      if (!allowedTypes.includes(selectedFile.type)) {
        setError('Please select a valid video file');
        return;
      }
      if (selectedFile.size > 100 * 1024 * 1024) { // 100MB
        setError('File size must be less than 100MB');
        return;
      }
      setFile(selectedFile);
      setTitle(selectedFile.name);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', title);
    if (categories.trim()) {
      formData.append('categories', categories);
    }

    try {
      const response = await videoAPI.upload(formData);
      setSuccess('Video uploaded successfully! Processing started.');
      setFile(null);
      setTitle('');
      // Reset file input
      document.getElementById('file-input').value = '';
    } catch (error) {
      setError(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h2>Upload Video</h2>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Video File:</label>
          <input
            id="file-input"
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Categories (comma-separated):</label>
          <input
            type="text"
            value={categories}
            onChange={(e) => setCategories(e.target.value)}
            placeholder="e.g., tutorial, music, gaming"
          />
        </div>
        <button type="submit" className="btn" disabled={uploading || !file}>
          {uploading ? 'Uploading...' : 'Upload Video'}
        </button>
      </form>

      {Object.keys(progress).length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h3>Processing Progress</h3>
          {Object.values(progress).map((p) => (
            <div key={p.videoId} className="card">
              <p>Status: {p.status}</p>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${p.progress}%` }}
                ></div>
              </div>
              <p>{p.progress}% complete</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Upload;