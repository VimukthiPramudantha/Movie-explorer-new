import React, { useContext } from 'react';
import { ThemeContext } from '../themeContext';
import { IconButton, Tooltip } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <Tooltip title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}>
      <IconButton 
        onClick={toggleTheme} 
        sx={{ 
          color: theme === 'light' ? '#475569' : 'var(--accent-color)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
            transform: 'rotate(15deg)',
          }
        }}
      >
        {theme === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
