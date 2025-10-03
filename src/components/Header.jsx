import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="bt-header">
      <div className="bt-container">
        <Link to="/" className="bt-logo" aria-label="BlogTyrant Home">
          <span className="bt-logo-left">BLOG</span>
          <span className="bt-logo-right">TYRANT</span>
        </Link>

        <nav className="bt-nav">
          <Link to="/" className="bt-link">Home</Link>
          <Link to="/updates" className="bt-link">UPDATES</Link>
          <Link to="/tools" className="bt-link">TOOLS</Link>
          <Link to="/best-of" className="bt-link">BEST OF</Link>
        </nav>

        <div className="bt-cta-wrap">
          {user ? (
            <>
              <Link to="/post/new" className="bt-cta me-2">
                <span className="bt-star" aria-hidden="true">★</span>
                ADD BLOG
              </Link>
              <button className="bt-cta" onClick={logout}>
                <span className="bt-star" aria-hidden="true">★</span>
                SIGN OUT
              </button>
            </>
          ) : (
            <Link to="/login" className="bt-cta">
              <span className="bt-star" aria-hidden="true">★</span>
              SIGN IN
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
