import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import PostDetails from './components/PostDetails';
import PostForm from './components/PostForm';
import Updates from './components/Updates';
import BestOf from './components/BestOf';
import Tools from './components/Tools';
import Login from './components/Login';
import SignUp from './components/SignUp'; // <- Import SignUp
import PrivateRoute from './components/PrivateRoute';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="container my-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/best-of" element={<BestOf />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/post/:id" element={<PostDetails />} />
          <Route path="/post/new" element={<PrivateRoute><PostForm /></PrivateRoute>} />
          <Route path="/post/edit/:id" element={<PrivateRoute><PostForm /></PrivateRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} /> {/* <- Sign-Up route */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}
