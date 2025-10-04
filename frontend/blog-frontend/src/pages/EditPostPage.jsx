// File: src/pages/EditPostPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function EditPostPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();
    const { id } = useParams(); // Get post ID from the URL

    useEffect(() => {
        // Fetch the post data when the page loads
        api.get(`/posts/${id}`)
            .then(response => {
                setTitle(response.data.title);
                setContent(response.data.content);
            })
            .catch(error => console.error("Failed to fetch post:", error));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/posts/${id}`, { title, content });
            navigate('/'); // Redirect to homepage after successful edit
        } catch (error) {
            console.error("Failed to update post:", error);
            alert("Failed to update post.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="post-form">
            <h2>Edit Post</h2>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post Title"
                required
            />
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your post content here..."
                rows="10"
                required
            />
            <button type="submit">Update Post</button>
        </form>
    );
}

export default EditPostPage;