/** @format */

import React from "react";
import "../Products/Product.css";
import { AiFillStar } from "react-icons/ai";
import { BsFillBagHeartFill } from "react-icons/bs";

const Card = ({ img, title, newPrice, prevPrice, star, reviews }) => {
  return (
    <div className="card">
      <img className="card-img" src={img} alt={title} />
      <div className="card-details">
        <h3 className="card-title">{title}</h3>
        <div className="card-reviews">
          {[...Array(star, star, star, star)].map((_, i) => (
            <AiFillStar key={i} className="rating-star" />
          ))}
          <span className="total-reviews">{reviews}</span>
        </div>
        <div className="card-price">
          <div className="price">
            <del>{prevPrice}</del> <span className="new-price">{newPrice}</span>
          </div>
          <div className="bag-icon">
            <BsFillBagHeartFill />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
