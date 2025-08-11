/** @format */

import React from "react";
import "../SideBar/Category/Category.css";
const Input = ({ handleChange, value, title, name, color }) => {
  return (
    <div>
      <label htmlFor="" className="sidebar-label-container">
        <input
          onChange={handleChange}
          type="radio"
          value={value}
          className="test"
          name={name}
        />
        <span className="checkmark" style={{ backgroundColor: color }}></span>
        {title}
      </label>
    </div>
  );
};

export default Input;
