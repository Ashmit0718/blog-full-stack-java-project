// File: src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import { jwtDecode } from 'jwt-decode'; // Import jwt-decode
import api from '../services/api';

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Get current user from token
    const token = localStorage.getItem('authToken');
    if (token) {
      const decoded = jwtDecode(token);
      setCurrentUser(decoded.sub); // 'sub' is the username in our token
    }
    
    fetchPosts();
  }, []);

  const fetchPosts = () => {
    api.get('/posts')
      .then(response => {
        setPosts(response.data);
      })
      .catch(error => console.error("Failed to fetch posts:", error));
  };

  const handleDelete = async (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await api.delete(`/posts/${postId}`);
        fetchPosts(); // Re-fetch posts to update the list
      } catch (error) {
        console.error("Failed to delete post:", error);
        alert("Failed to delete post.");
      }
    }
  };

  return (
    <div>
      <h1>Latest Posts</h1>
      {posts.length > 0 ? (
        posts.map(post => (
          <article key={post.id} className="post-summary">
            <h2>{post.title}</h2>
            <p className="post-meta">by {post.author.username}</p>
            <p>{post.content}</p>
            {/* Show buttons only if current user is the author */}
            {currentUser && currentUser === post.author.username && (
              <div className="post-actions">
                <Link to={`/edit-post/${post.id}`} className="button-edit">Edit</Link>
                <button onClick={() => handleDelete(post.id)} className="button-delete">Delete</button>
              </div>
            )}
          </article>
        ))
      ) : (
        <p>No posts to display. Log in and create one!</p>
      )}
    </div>
  );
}

export default HomePage;