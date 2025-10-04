import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function CreatePostPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/posts', { title, content });
            navigate('/');
        } catch (error) {
            console.error("Failed to create post:", error);
            alert("Failed to create post. Are you logged in?");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="post-form">
            <h2>Create a New Post</h2>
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
            <button type="submit">Publish Post</button>
        </form>
    );
}

export default CreatePostPage;