// src/components/Navbar/MainNavbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import './styles/Navbar.module.css';

// Import sub-components
import Logo from './components/Logo';
import NavLinks from './components/NavLinks';
import SearchBar from './components/SearchBar';
import UserMenu from './components/UserMenu';
import CartIcon from './components/CartIcon';
import ThemeToggle from './components/ThemeToggle';
import LanguageToggle from './components/LanguageToggle';

const MainNavbar = () => {
    const { t, isRTL } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    const handleSearch = (query) => {
        console.log('Searching for:', query);
        // Implement search logic
    };
    
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };
    
    return (
        <header className="navbar-container" data-theme={theme}>
            <div className="navbar-wrapper">
                {/* Logo */}
                <Logo />
                
                {/* Desktop Navigation */}
                <nav className="nav-desktop" aria-label="Main navigation">
                    <NavLinks currentPath={location.pathname} />
                </nav>
                
                {/* Right Side Actions */}
                <div className="navbar-actions">
                    <SearchBar 
                        placeholder={t.search} 
                        onSearch={handleSearch}
                        className="search-desktop"
                    />
                    
                    <LanguageToggle />
                    <ThemeToggle onToggle={toggleTheme} />
                    <CartIcon itemCount={3} />
                    <UserMenu />
                </div>
                
                {/* Mobile Menu Button */}
                <button 
                    className={`mobile-menu-button ${isMobileMenuOpen ? 'open' : ''}`}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    <span className="menu-icon"></span>
                </button>
            </div>
            
            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="mobile-menu-overlay" onClick={toggleMobileMenu}>
                    <div className="mobile-menu" onClick={e => e.stopPropagation()}>
                        <nav className="nav-mobile" aria-label="Mobile navigation">
                            <NavLinks currentPath={location.pathname} mobile />
                        </nav>
                        
                        <div className="mobile-actions">
                            <SearchBar 
                                placeholder={t.search} 
                                onSearch={handleSearch}
                                className="search-mobile"
                            />
                            <LanguageToggle />
                            <ThemeToggle onToggle={toggleTheme} />
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default MainNavbar;