import React from "react";
import { Link } from "react-router-dom";
import NavDropdown from "react-bootstrap/NavDropdown";
import {
  Tag, // Generic Tag for all categories
  Monitor, // For Electronics
  Shirt, // For Clothing/Fashion
  Home, // For Home Goods
  BookOpen, // For Media
  Star, // For View All
} from "lucide-react";

const DropDownForNav = () => {
  return (
    <NavDropdown
      title={
        <>
          <Tag className="me-1" size={16} />
          Categories
        </>
      }
      id="categories-dropdown"
      className="nav-dropdown"
    >
      <NavDropdown.Item as={Link} to="/categories/electronics">
        <Monitor className="me-2" size={16} />
        Electronics
      </NavDropdown.Item>
      <NavDropdown.Item as={Link} to="/categories/clothing">
        <Shirt className="me-2" size={16} />
        Clothing & Apparel
      </NavDropdown.Item>
      <NavDropdown.Item as={Link} to="/categories/home-goods">
        <Home className="me-2" size={16} />
        Home & Kitchen
      </NavDropdown.Item>
      <NavDropdown.Item as={Link} to="/categories/media">
        <BookOpen className="me-2" size={16} />
        Books, Movies & Music
      </NavDropdown.Item>
      <NavDropdown.Divider />
      <NavDropdown.Item as={Link} to="/categories/all">
        <Star className="me-2" size={16} />
        View All Categories
      </NavDropdown.Item>
    </NavDropdown>
  );
};

export default DropDownForNav;
