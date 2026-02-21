// Rest of your component code...
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
// import { useLanguage } from '../context/LanguageContext.jsx';
import "./Navbar/Navbar.css";

// Import Bootstrap components
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import DropDownForNav from "./Navbar/components/DropDownForNav";
// Custom components (you'll create these next)
import ThemeToggle from "./Navbar/ThemeToggle";
const MainNavbar = () => {
  // const { t, isRTL } = useLanguage();
  const { isDarkMode } = useTheme();

  // State for cart items count
  // const [cartItems, setCartItems] = useState(5); // Mock data

  // // State for notifications
  // const [notifications, setNotifications] = useState(3); // Mock data

  // Search state

  return (
    <Navbar
      expand="lg"
      className={`main-navbar ${isDarkMode ? "dark" : "light"}`}
      fixed="top"
      bg={isDarkMode ? "dark" : "light"}
      variant={isDarkMode ? "dark" : "light"}
    >
      <Container fluid="xxl">
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          <span className="logo-icon">🛍️</span>
          <span className="logo-text">
            <span className="brand-name">Style</span>
            <span className="brand-sub">Shop</span>
          </span>
        </Navbar.Brand>

        {/* Search Bar - Desktop */}

        {/* Navbar Toggle for mobile */}
        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          {/* Navigation Links */}
          <Nav className={`mx-auto  me-lg-3`}>
            <Nav.Link as={Link} to="/" className="nav-link-item">
              <i className="bi bi-house-door me-1"></i>
              home
            </Nav.Link>

            <Nav.Link as={Link} to="/products" className="nav-link-item">
              <i className="bi bi-grid me-1"></i>
              products
            </Nav.Link>

            {/* Categories Dropdown */}
            <DropDownForNav />
            <Nav.Link as={Link} to="/about" className="nav-link-item">
              <i className="bi bi-info-circle me-1"></i>
              about
            </Nav.Link>

            <Nav.Link as={Link} to="/contact" className="nav-link-item">
              <i className="bi bi-telephone me-1"></i>
              contact
            </Nav.Link>
          </Nav>

          {/* Right Side Actions */}
          <div className={`d-flex align-items-center ms-auto`}>
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Notifications */}
            <Button
              variant="link"
              className="position-relative text-decoration-none"
              as={Link}
              to="/notifications"
            >
              <i className="bi bi-bell fs-5"></i>
              {/* {notifications > 0 && (
                                <Badge 
                                    pill 
                                    bg="danger" 
                                    className="notification-badge"
                                >
                                    {notifications}
                                </Badge>
                            )} */}
            </Button>

            {/* Wishlist */}
            <Button
              variant="link"
              className="position-relative text-decoration-none"
              as={Link}
              to="/wishlist"
            >
              <i className="bi bi-heart fs-5"></i>
              <Badge pill bg="info" className="wishlist-badge">
                2
              </Badge>
            </Button>

            {/* Cart */}
            <Button
              variant="link"
              className="position-relative text-decoration-none cart-btn"
              as={Link}
              to="/cart"
            >
              <i className="bi bi-cart3 fs-5"></i>
              {/* {cartItems > 0 && (
                                <Badge 
                                    pill 
                                    bg="primary" 
                                    className="cart-badge"
                                >
                                    {cartItems}
                                </Badge>
                            )} */}
              <span className="cart-text d-none d-md-inline ms-1">cart</span>
            </Button>

            {/* User Dropdown */}
            <NavDropdown
              title={
                <div className="user-avatar">
                  <i className="bi bi-person-circle fs-4"></i>
                </div>
              }
              id="user-dropdown"
              className="user-dropdown"
            >
              <NavDropdown.Item as={Link} to="/profile">
                <i className="bi bi-person me-2"></i>
                profile
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/orders">
                <i className="bi bi-box-seam me-2"></i>
                orders
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/wishlist">
                <i className="bi bi-heart me-2"></i>
                wishlist
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/login">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                login
              </NavDropdown.Item>
            </NavDropdown>
          </div>

          {/* Mobile Search */}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MainNavbar;

///========================================================================
// when I was planning to use arabic
///========================================================================

// // Rest of your component code...
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useTheme } from '../context/ThemeContext';
// import { useLanguage } from '../context/LanguageContext.jsx';
// import './Navbar/Navbar.css';

// // Import Bootstrap components
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import Form from 'react-bootstrap/Form';
// import InputGroup from 'react-bootstrap/InputGroup';
// import Button from 'react-bootstrap/Button';
// import Badge from 'react-bootstrap/Badge';

// // Custom components (you'll create these next)
// import ThemeToggle from './Navbar/ThemeToggle';
// import LanguageToggle from './Navbar/LanguageToggle';

// const MainNavbar = () => {
//     const { t, isRTL } = useLanguage();
//     const { isDarkMode } = useTheme();

//     // State for cart items count
//     // const [cartItems, setCartItems] = useState(5); // Mock data

//     // // State for notifications
//     // const [notifications, setNotifications] = useState(3); // Mock data

//     // Search state
//     const [searchQuery, setSearchQuery] = useState('');

//     const handleSearch = (e) => {
//         e.preventDefault();
//         console.log('Searching for:', searchQuery);
//         // Implement search logic
//     };

//     return (
//         <Navbar
//             expand="lg"
//             className={`main-navbar ${isDarkMode ? 'dark' : 'light'}`}
//             fixed="top"
//             bg={isDarkMode ? 'dark' : 'light
//             variant={isDarkMode ? 'dark' : 'light
//             dir={isRTL ? 'rtl' : 'ltr
//         >
//             <Container fluid="xxl">
//                 {/* Logo */}
//                 <Navbar.Brand as={Link} to="/" className="brand-logo">
//                     <span className="logo-icon">🛍️</span>
//                     <span className="logo-text">
//                         <span className="brand-name">Style</span>
//                         <span className="brand-sub">Shop</span>
//                     </span>
//                 </Navbar.Brand>

//                 {/* Search Bar - Desktop */}
//                 <Form
//                     className={`d-none d-lg-flex search-form ${isRTL ? 'me-3' : 'ms-3`}
//                     onSubmit={handleSearch}
//                 >
//                     <InputGroup>
//                         <Form.Control
//                             type="search"
//                             placeholder={t.search}
//                             value={searchQuery}
//                             onChange={(e) => setSearchQuery(e.target.value)}
//                             className="search-input"
//                         />
//                         <Button
//                             variant={isDarkMode ? "outline-light" : "outline-primary"}
//                             type="submit"
//                             className="search-btn"
//                         >
//                             <i className="bi bi-search"></i>
//                         </Button>
//                     </InputGroup>
//                 </Form>

//                 {/* Navbar Toggle for mobile */}
//                 <Navbar.Toggle aria-controls="navbarScroll" />

//                 <Navbar.Collapse id="navbarScroll">
//                     {/* Navigation Links */}
//                     <Nav className={`mx-auto ${isRTL ? 'ms-lg-3' : 'me-lg-3`}>
//                         <Nav.Link as={Link} to="/" className="nav-link-item">
//                             <i className="bi bi-house-door me-1"></i>
//                             {t.home}
//                         </Nav.Link>

//                         <Nav.Link as={Link} to="/products" className="nav-link-item">
//                             <i className="bi bi-grid me-1"></i>
//                             {t.products}
//                         </Nav.Link>

//                         {/* Categories Dropdown */}
//                         <NavDropdown
//                             title={
//                                 <>
//                                     <i className="bi bi-layers me-1"></i>
//                                     {t.categories}
//                                 </>
//                             }
//                             id="categories-dropdown"
//                             className="nav-dropdown"
//                         >
//                             <NavDropdown.Item as={Link} to="/category/electronics">
//                                 <i className="bi bi-phone me-2"></i>
//                                 {t.electronics}
//                             </NavDropdown.Item>
//                             <NavDropdown.Item as={Link} to="/category/fashion">
//                                 <i className="bi bi-tag me-2"></i>
//                                 {t.fashion}
//                             </NavDropdown.Item>
//                             <NavDropdown.Item as={Link} to="/category/home">
//                                 <i className="bi bi-house me-2"></i>
//                                 {t.homeDecor}
//                             </NavDropdown.Item>
//                             <NavDropdown.Divider />
//                             <NavDropdown.Item as={Link} to="/categories">
//                                 <i className="bi bi-eye me-2"></i>
//                                 View All Categories
//                             </NavDropdown.Item>
//                         </NavDropdown>

//                         <Nav.Link as={Link} to="/about" className="nav-link-item">
//                             <i className="bi bi-info-circle me-1"></i>
//                             {t.about}
//                         </Nav.Link>

//                         <Nav.Link as={Link} to="/contact" className="nav-link-item">
//                             <i className="bi bi-telephone me-1"></i>
//                             {t.contact}
//                         </Nav.Link>
//                     </Nav>

//                     {/* Right Side Actions */}
//                     <div className={`d-flex align-items-center ${isRTL ? 'me-auto' : 'ms-auto`}>
//                         {/* Theme Toggle */}
//                         <ThemeToggle />

//                         {/* Language Toggle */}
//                         <LanguageToggle />

//                         {/* Notifications */}
//                         <Button
//                             variant="link"
//                             className="position-relative text-decoration-none"
//                             as={Link}
//                             to="/notifications"
//                         >
//                             <i className="bi bi-bell fs-5"></i>
//                             {/* {notifications > 0 && (
//                                 <Badge
//                                     pill
//                                     bg="danger"
//                                     className="notification-badge"
//                                 >
//                                     {notifications}
//                                 </Badge>
//                             )} */}
//                         </Button>

//                         {/* Wishlist */}
//                         <Button
//                             variant="link"
//                             className="position-relative text-decoration-none"
//                             as={Link}
//                             to="/wishlist"
//                         >
//                             <i className="bi bi-heart fs-5"></i>
//                             <Badge
//                                 pill
//                                 bg="info"
//                                 className="wishlist-badge"
//                             >
//                                 2
//                             </Badge>
//                         </Button>

//                         {/* Cart */}
//                         <Button
//                             variant="link"
//                             className="position-relative text-decoration-none cart-btn"
//                             as={Link}
//                             to="/cart"
//                         >
//                             <i className="bi bi-cart3 fs-5"></i>
//                             {/* {cartItems > 0 && (
//                                 <Badge
//                                     pill
//                                     bg="primary"
//                                     className="cart-badge"
//                                 >
//                                     {cartItems}
//                                 </Badge>
//                             )} */}
//                             <span className="cart-text d-none d-md-inline ms-1">
//                                 {t.cart}
//                             </span>
//                         </Button>

//                         {/* User Dropdown */}
//                         <NavDropdown
//                             title={
//                                 <div className="user-avatar">
//                                     <i className="bi bi-person-circle fs-4"></i>
//                                 </div>
//                             }
//                             id="user-dropdown"
//                             align={isRTL ? 'start' : 'end
//                             className="user-dropdown"
//                         >
//                             <NavDropdown.Item as={Link} to="/profile">
//                                 <i className="bi bi-person me-2"></i>
//                                 {t.profile}
//                             </NavDropdown.Item>
//                             <NavDropdown.Item as={Link} to="/orders">
//                                 <i className="bi bi-box-seam me-2"></i>
//                                 {t.orders}
//                             </NavDropdown.Item>
//                             <NavDropdown.Item as={Link} to="/wishlist">
//                                 <i className="bi bi-heart me-2"></i>
//                                 {t.wishlist}
//                             </NavDropdown.Item>
//                             <NavDropdown.Divider />
//                             <NavDropdown.Item as={Link} to="/login">
//                                 <i className="bi bi-box-arrow-in-right me-2"></i>
//                                 {t.login}
//                             </NavDropdown.Item>
//                         </NavDropdown>
//                     </div>

//                     {/* Mobile Search */}
//                     <Form className="d-lg-none mt-3" onSubmit={handleSearch}>
//                         <InputGroup>
//                             <Form.Control
//                                 type="search"
//                                 placeholder={t.search}
//                                 value={searchQuery}
//                                 onChange={(e) => setSearchQuery(e.target.value)}
//                             />
//                             <Button variant="primary" type="submit">
//                                 <i className="bi bi-search"></i>
//                             </Button>
//                         </InputGroup>
//                     </Form>
//                 </Navbar.Collapse>
//             </Container>
//         </Navbar>
//     );
// };

// export default MainNavbar;

///----------------------------------------------------------
