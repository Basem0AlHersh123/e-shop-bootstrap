import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import Button from 'react-bootstrap/Button';

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    
    return (
        <Button
            variant="outline-secondary"
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
            {isDarkMode ? (
                <>
                    <i className="bi bi-sun-fill me-1"></i>
                    <span className="d-none d-md-inline">☀️</span>
                </>
            ) : (
                <>
                    <i className="bi bi-moon-stars-fill me-1"></i>
                    <span className="d-none d-md-inline">🌒</span>
                </>
            )}
        </Button>
    );
};

export default ThemeToggle;