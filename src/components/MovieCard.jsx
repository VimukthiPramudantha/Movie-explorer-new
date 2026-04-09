import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Rating,
  CardActionArea,
  Box,
  Chip
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import StarIcon from '@mui/icons-material/Star';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <Card
      sx={{
        width: 220,
        m: 1.5,
        backgroundColor: "var(--card-bg)",
        backdropFilter: "blur(8px)",
        borderRadius: "16px",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        border: "1px solid var(--glass-border)",
        boxShadow: "var(--shadow)",
        position: "relative",
        "&:hover": {
          transform: "translateY(-10px) scale(1.02)",
          boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.5)",
          border: "1px solid var(--accent-color)",
          "& .card-overlay": {
            opacity: 1,
          },
          "& .card-media": {
            transform: "scale(1.1)",
          }
        },
      }}
      onClick={handleClick}
    >
      <CardActionArea sx={{ display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'stretch' }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', height: 320 }}>
          <CardMedia
            className="card-media"
            component="img"
            image={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "https://via.placeholder.com/300x450?text=No+Poster"
            }
            alt={movie.title}
            sx={{
              height: '100%',
              transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
          
          {/* Rating Badge */}
          <Chip
            icon={<StarIcon sx={{ color: 'var(--accent-color) !important', fontSize: '0.9rem !important' }} />}
            label={movie.vote_average?.toFixed(1)}
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(4px)',
              color: 'white',
              fontWeight: 700,
              fontSize: '0.75rem',
              height: '24px',
              border: '1px solid var(--glass-border)',
              '& .MuiChip-label': { px: 1 }
            }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 2, background: 'linear-gradient(to top, var(--card-bg), transparent)' }}>
          <Typography 
            variant="subtitle1" 
            sx={{ 
              fontWeight: 700, 
              lineHeight: 1.2, 
              mb: 0.5,
              color: 'var(--text-color)',
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 2,
              height: '2.4em'
            }}
          >
            {movie.title}
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.5)', fontWeight: 500 }}>
              {movie.release_date?.split("-")[0]}
            </Typography>
            <Rating
              value={movie.vote_average / 2}
              readOnly
              precision={0.5}
              size="small"
              sx={{ color: 'var(--accent-color)' }}
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default MovieCard;
