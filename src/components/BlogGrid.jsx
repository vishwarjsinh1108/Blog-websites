import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../actions/postsActions';
import BlogCard from './BlogCard';

export default function BlogGrid(){
  const dispatch = useDispatch();
  const posts = useSelector(s => s.posts.items || []);

  useEffect(()=>{ dispatch(fetchPosts()); }, [dispatch]);

  return (
    <div className="row gx-4 gy-4">
      {posts.map((p, idx) => (
        <div key={p.id} className="col-lg-4 col-md-6">
          <BlogCard post={p} />
        </div>
      ))}
    </div>
  );
}
