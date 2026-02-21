// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
// Using Lucide React for icons again
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    // bg-dark provides the professional dark background, text-white ensures good contrast.
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">

          {/* Column 1: Brand & About */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">E-Shop 🛒</h5>
            <p>
              Your premier destination for high-quality goods delivered globally. We prioritize excellent service and customer satisfaction above all else.
            </p>
          </div>

          {/* Column 2: Products/Shop Links */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Products</h5>
            <p><Link to="/category/electronics" className="text-white" style={{ textDecoration: 'none' }}>Electronics</Link></p>
            <p><Link to="/category/clothing" className="text-white" style={{ textDecoration: 'none' }}>Clothing & Apparel</Link></p>
            <p><Link to="/category/home-goods" className="text-white" style={{ textDecoration: 'none' }}>Home & Kitchen</Link></p>
            <p><Link to="/products" className="text-white" style={{ textDecoration: 'none' }}>View All Products</Link></p>
          </div>

          {/* Column 3: Useful Links/Company Info */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Useful Links</h5>
            <p><Link to="/about" className="text-white" style={{ textDecoration: 'none' }}>About Us</Link></p>
            <p><Link to="/contact" className="text-white" style={{ textDecoration: 'none' }}>Contact Us</Link></p>
            <p><Link to="/order-status" className="text-white" style={{ textDecoration: 'none' }}>Order Status</Link></p>
            <p><Link to="/faq" className="text-white" style={{ textDecoration: 'none' }}>Help / FAQ</Link></p>
          </div>

          {/* Column 4: Contact Information */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Contact</h5>
            <p><MapPin size={16} style={{ display: 'inline', marginRight: '10px' }} /> 123 E-Shop St, Commerce City, 10001</p>
            <p><Mail size={16} style={{ display: 'inline', marginRight: '10px' }} /> info@eshop.com</p>
            <p><Phone size={16} style={{ display: 'inline', marginRight: '10px' }} /> +01 234 567 89</p>
          </div>
        </div>

        <hr className="mb-4" />

        {/* Bottom Bar: Copyright and Socials */}
        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="text-center text-md-start">
              Copyright © 2026 All rights reserved by: 
              <Link to="/" style={{ textDecoration: 'none' }}><strong className="text-warning"> E-Shop</strong></Link>
            </p>
          </div>
          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-end">
              <ul className="list-unstyled list-inline">
                <li className="list-inline-item m-4">
                  <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}><Facebook /></Link>
                </li>
                <li className="list-inline-item m-4">
                  <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}><Twitter /></Link>
                </li>
                <li className="list-inline-item m-4">
                  <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}><Instagram /></Link>
                </li>
                <li className="list-inline-item m-4">
                  <Link to="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}><Linkedin /></Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
