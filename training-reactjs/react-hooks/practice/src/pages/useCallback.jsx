import React, { useState, useEffect, useCallback } from 'react';
import { API_URL } from '../constants';

const UserItem = React.memo(({ user, onSelect }) => {
  return (
    <li
      onClick={() => onSelect(user.id)}
      style={{
        cursor: 'pointer',
        padding: '10px 15px',
        marginBottom: 8,
        backgroundColor: '#f0f0f0',
        borderRadius: 6,
        transition: 'background 0.2s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e0e0e0'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'}
    >
      {user.name}
    </li>
  );
});

function UserPostViewer() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/users`)
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(() => setUsers([]));
  }, []);

  const handleSelectUser = useCallback((userId) => {
    setSelectedUserId(userId);
    setLoading(true);
    fetch(`${API_URL}/posts?userId=${userId}`)
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: 800,
        margin: '40px auto',
        padding: 20,
        background: '#ffffff',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        borderRadius: 8,
      }}
    >
      <h2 style={{ marginBottom: 20, textAlign: 'center', color: '#333' }}>
        User Post Viewer
      </h2>

      <div style={{ display: 'flex', gap: 30 }}>
        <div style={{ width: '35%' }}>
          <h3 style={{ borderBottom: '1px solid #ccc', paddingBottom: 8 }}>Users</h3>
          <ul style={{ padding: 0, listStyle: 'none' }}>
            {users.map(user => (
              <UserItem key={user.id} user={user} onSelect={handleSelectUser} />
            ))}
          </ul>
        </div>

        <div style={{ width: '65%' }}>
          {loading && <p>Loading posts...</p>}
          {selectedUserId && !loading && (
            <div>
              <h3 style={{ color: '#444', marginBottom: 10 }}>
                Posts by User {selectedUserId}
              </h3>
              <ul style={{ paddingLeft: 20 }}>
                {posts.map(post => (
                  <li key={post.id} style={{ marginBottom: 8 }}>
                    • {post.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!selectedUserId && !loading && (
            <p style={{ color: '#777' }}>Chọn một người dùng để xem bài viết.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserPostViewer;
