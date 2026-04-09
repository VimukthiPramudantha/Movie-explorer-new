import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MovieFilterIcon from '@mui/icons-material/MovieFilter';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HomeIcon from '@mui/icons-material/Home';
import LoginIcon from '@mui/icons-material/Login';
import ThemeToggle from './ThemeToggle';
import './NavBar.css';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🎬</span>
          <span className="logo-text">MOVIE<span className="highlight">EXPLORER</span></span>
        </Link>
        
        <ul className="nav-links">
          <li className={isActive('/') ? 'active' : ''}>
            <Link to="/">
              <HomeIcon className="nav-icon" />
              <span>Home</span>
            </Link>
          </li>
          <li className={isActive('/movies') ? 'active' : ''}>
            <Link to="/movies">
              <MovieFilterIcon className="nav-icon" />
              <span>Explore</span>
            </Link>
          </li>
          <li className={isActive('/favorites') ? 'active' : ''}>
            <Link to="/favorites">
              <FavoriteIcon className="nav-icon" />
              <span>Watchlist</span>
            </Link>
          </li>
          <li className={isActive('/login') ? 'active' : ''}>
            <Link to="/login" className="login-btn">
              <LoginIcon className="nav-icon" />
              <span>Login</span>
            </Link>
          </li>
          <li className="theme-toggle-nav">
            <ThemeToggle />
          </li>
          <li>
            <Link to="/profile" className="profile-link">
              <AccountCircle fontSize="large" className="account-icon" />
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
