import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogCard({ post }){
  const thumb = post.image || `https://via.placeholder.com/600x350.png?text=${encodeURIComponent(post.title)}`;
  return (
    <article className="card blog-card h-100 shadow-sm dark-mode main">
      <img src={thumb} className="card-img-top" alt={post.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{post.title}</h5>
        <p className="card-text text-light small">{post.description}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <small className="text-light">{post.author} • {post.date}</small>
          <Link to={`/post/${post.id}`} className="btn btn-sm btn-outline-primary">Read</Link>
        </div>
      </div>
    </article>
  );
}
