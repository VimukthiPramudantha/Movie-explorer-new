import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import MovieCard from '../components/MovieCard';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Button, IconButton, Typography, Box, Container } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const API_KEY = '1661898522a7fbc95d9a46a24ff55ce3';
const TRENDING_API = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(TRENDING_API)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.results)) {
          setMovies(data.results);
        }
      })
      .catch((err) => console.error('Error:', err));
  }, []);

  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.min(movies.length, 5));
    }, 8000);
    return () => clearInterval(interval);
  }, [movies]);

  const nextBanner = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.min(movies.length, 5));
  };

  const prevBanner = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.min(movies.length, 5)) % Math.min(movies.length, 5));
  };

  const currentMovie = movies[currentIndex];

  return (
    <div className="home-container">
      <NavBar />
      
      {/* 🎬 Cinematic Hero Section */}
      <section className="hero-section">
        {movies.length > 0 && (
          <div 
            className="hero-banner"
            style={{ backgroundImage: `url(${IMAGE_BASE_URL}${currentMovie?.backdrop_path})` }}
          >
            <div className="hero-overlay">
              <Container maxWidth="xl" className="hero-content">
                <Box className="animate-fade-in">
                  <Typography variant="overline" className="hero-trending">
                    #{(currentIndex + 1)} in Movies Today
                  </Typography>
                  <Typography variant="h1" className="hero-title">
                    {currentMovie?.title}
                  </Typography>
                  <Typography variant="body1" className="hero-description">
                    {currentMovie?.overview}
                  </Typography>
                  
                  <Box className="hero-actions">
                    <Button 
                      variant="contained" 
                      startIcon={<PlayArrowIcon />}
                      className="play-btn"
                      onClick={() => navigate(`/movie/${currentMovie?.id}`)}
                    >
                      Play Now
                    </Button>
                    <Button 
                      variant="outlined" 
                      startIcon={<InfoOutlinedIcon />}
                      className="info-btn"
                      onClick={() => navigate(`/movie/${currentMovie?.id}`)}
                    >
                      More Info
                    </Button>
                  </Box>
                </Box>
              </Container>

              <div className="banner-controls">
                <IconButton onClick={prevBanner} className="control-btn"><ArrowBackIosNewIcon /></IconButton>
                <IconButton onClick={nextBanner} className="control-btn"><ArrowForwardIosIcon /></IconButton>
              </div>

              <div className="hero-bottom-gradient"></div>
            </div>
          </div>
        )}
      </section>

      <main className="main-content">
        {/* 🔥 Trending Movies Section */}
        <section className="trending-section">
          <Container maxWidth="xl">
            <div className="section-header">
              <Typography variant="h4" className="section-title">
                Trending <span className="highlight">Now</span>
              </Typography>
              <Button onClick={() => navigate('/movies')} className="see-all-btn">See All</Button>
            </div>
            
            <div className="movies-slider">
              {movies.slice(0, 15).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </Container>
        </section>

        {/* ✨ Why Choose Section */}
        <section className="features-section">
          <Container maxWidth="lg">
            <Typography variant="h3" align="center" className="features-title">
              Ultimate Cinematic Experience
            </Typography>
            <div className="features-grid">
              <div className="feature-item animate-hover">
                <div className="feature-icon">📺</div>
                <Typography variant="h5">Smart TV Ready</Typography>
                <Typography variant="body2">Watch on everything from Apple TV to Xbox.</Typography>
              </div>
              <div className="feature-item animate-hover">
                <div className="feature-icon">⏬</div>
                <Typography variant="h5">Offline Mode</Typography>
                <Typography variant="body2">Take your movies with you, even without internet.</Typography>
              </div>
              <div className="feature-item animate-hover">
                <div className="feature-icon">🔄</div>
                <Typography variant="h5">Cross-Platform</Typography>
                <Typography variant="body2">Seamlessly switch between phone, tablet, and TV.</Typography>
              </div>
              <div className="feature-item animate-hover">
                <div className="feature-icon">🛡️</div>
                <Typography variant="h5">Kids Safe</Typography>
                <Typography variant="body2">Curated content for the younger audience.</Typography>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
