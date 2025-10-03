import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useDispatch } from 'react-redux';
import { deletePost } from '../actions/postsActions';

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then(res => setPost(res.data))
      .catch(console.error);
  }, [id]);

  if (!post) return <div>Loading...</div>;

  const isUserSignedIn = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return !!user; // true if signed in
  };

  const handleDelete = () => {
    if (!isUserSignedIn()) {
      alert('You must be signed in to delete a post!');
      navigate('/login');
      return;
    }

    if (window.confirm('Delete this post?')) {
      dispatch(deletePost(post.id));
      
    }
    navigate('/');
  };

  const handleEdit = () => {
    if (!isUserSignedIn()) {
      alert('You must be signed in to edit a post!');
      navigate('/login');
      return;
    }

    navigate(`/post/edit/${post.id}`);
  };

  // Split content into paragraphs
  const paragraphs = post.content.split("\n\n");

  return (
    <div className="card p-4 shadow-sm bg-dark">
      {/* Title and Meta */}
      <div className="mb-3 d-flex justify-content-between align-items-start">
        <div>
          <h1 className="fw-bold text-light">{post.title}</h1>
          <small className="text-light">
            {post.author} • {post.date} • {post.category}
          </small>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline-primary" onClick={handleEdit}>Edit</button>
          <button className="btn btn-outline-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>

      <hr />

      {/* Image */}
      {post.image && (
        <img 
          src={post.image} 
          alt={post.title} 
          className="img-fluid rounded mb-4" 
          style={{ maxHeight: '450px', objectFit: 'cover', width: '100%' }} 
        />
      )}

      {/* Content */}
      <div className="mb-4">
        {paragraphs.map((para, index) => (
          <p key={index} className="lead text-light">{para}</p>
        ))}
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="mb-3">
          <strong>Tags:</strong>
          {post.tags.map((tag, index) => (
            <span key={index} className="badge bg-secondary ms-2 text-light">{tag}</span>
          ))}
        </div>
      )}

      {/* Likes and Views */}
      <div className="mb-3 text-light">
        ❤️ {post.likes} Likes • 👁️ {post.views} Views
      </div>

      <Link to="/" className="btn btn-link">← Back</Link>
    </div>
  );
}
