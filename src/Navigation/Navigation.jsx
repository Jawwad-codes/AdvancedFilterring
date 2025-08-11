/** @format */

import React from "react";
import { FiHeart } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import "./Nav.css";
const Navigation = ({ handleInputChange, query }) => {
  return (
    <nav>
      <div className="nav-container">
        <input
          type="text"
          className="search-input"
          placeholder="Enter Your Search Shoes"
          value={query}
          onChange={handleInputChange}
        />
      </div>
      <div className="profile-container">
        <a href="#">
          <FiHeart className="nav-icons"></FiHeart>
        </a>
        <a href="#">
          <FaShoppingCart className="nav-icons"></FaShoppingCart>
        </a>
        <a href="#">
          <FaUser className="nav-icons"></FaUser>
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
