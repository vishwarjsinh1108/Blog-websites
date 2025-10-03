import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost, updatePost } from '../actions/postsActions';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { storage } from "./firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import './PostForm.css';

// Default image (you can replace this URL with your own)
const DEFAULT_IMAGE = "https://tse1.mm.bing.net/th/id/OIP.oqS6Tt-p6kqtVj2fmphd1wHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3";

const blank = { 
  title:'', 
  description:'', 
  content:'', 
  author:'', 
  date:'', 
  category:'', 
  image:'' 
};

export default function PostForm(){
  const { id } = useParams();
  const [form, setForm] = useState(blank);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(()=>{
    if(id){
      api.get(`/posts/${id}`).then(res=>setForm(res.data)).catch(console.error);
    }
  },[id]);

  // Upload image to Firebase Storage
  const uploadImage = async () => {
    if (!file) return null;
    const fileRef = ref(storage, `posts/${Date.now()}_${file.name}`);
    await uploadBytes(fileRef, file);
    return await getDownloadURL(fileRef);
  };

  const submit = async e => {
    e.preventDefault();
    setUploading(true);

    let imageUrl = form.image;

    // If new file selected → upload
    if(file){
      imageUrl = await uploadImage();
    }

    // If no image at all → set default
    if(!imageUrl){
      imageUrl = DEFAULT_IMAGE;
    }

    const newPost = {
      ...form,
      image: imageUrl,
      date: id ? form.date : new Date().toISOString().slice(0,10)
    };

    if(id) dispatch(updatePost(id, newPost));
    else dispatch(addPost(newPost));

    setUploading(false);
    navigate('/');
  };

  return (
    <form onSubmit={submit} className="postform-card">
      <h4 className="postform-title">{id ? 'Edit Post' : 'Create Post'}</h4>

      <div className="postform-group">
        <input 
          required 
          className="postform-input" 
          placeholder="Title" 
          value={form.title} 
          onChange={e=>setForm({...form,title:e.target.value})} 
        />
      </div>

      <div className="postform-group">
        <input 
          className="postform-input" 
          placeholder="Description" 
          value={form.description} 
          onChange={e=>setForm({...form,description:e.target.value})} 
        />
      </div>

      <div className="postform-group">
        <textarea 
          required 
          className="postform-input postform-textarea" 
          placeholder="Content" 
          value={form.content} 
          onChange={e=>setForm({...form,content:e.target.value})} 
        />
      </div>

      <div className="postform-row">
        <input 
          className="postform-input" 
          placeholder="Author" 
          value={form.author} 
          onChange={e=>setForm({...form,author:e.target.value})} 
        />
        <input 
          className="postform-input" 
          placeholder="Category" 
          value={form.category} 
          onChange={e=>setForm({...form,category:e.target.value})} 
        />
      </div>

      {/* Image Upload */}
      <div className="postform-group">
        <label>Upload Image</label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={e => setFile(e.target.files[0])} 
        />
        <img 
          src={
            file 
              ? URL.createObjectURL(file) 
              : (form.image || DEFAULT_IMAGE)
          } 
          alt="preview" 
          className="postform-preview" 
        />
      </div>

      <div className="postform-buttons">
        <button 
          type="button" 
          className="postform-btn-secondary" 
          onClick={()=>navigate('/')}
        >
          Cancel
        </button>
        <button 
          type="submit" 
          className="postform-btn-primary" 
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Save"}
        </button>
      </div>
    </form>
  );
}
