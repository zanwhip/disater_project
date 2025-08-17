import React, { useState, useEffect, useMemo } from 'react';

function PostStatistics() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const postStats = useMemo(() => {
    console.log('Calculating post statistics...');
    const totalPosts = posts.length;
    const avgTitleLength = totalPosts
      ? (posts.reduce((sum, post) => sum + post.title.length, 0) / totalPosts).toFixed(2)
      : 0;
    const longestPost = posts.reduce((max, post) => 
      post.body.length > max.body.length ? post : max, { body: '' });
    
    return { totalPosts, avgTitleLength, longestPost: longestPost.title };
  }, [posts]);

  return (
    <div>
      <h3>Post Statistics</h3>
      {loading && <p>Loading...</p>}
      <p>Total Posts: {postStats.totalPosts}</p>
      <p>Average Title Length: {postStats.avgTitleLength} characters</p>
      <p>Longest Post Title: {postStats.longestPost || 'N/A'}</p>
    </div>
  );
}

export default PostStatistics;