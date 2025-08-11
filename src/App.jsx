/** @format */

import React, { useState } from "react";

import Navigation from "./Navigation/Navigation";
import Product from "./Products/Product";
import Recommended from "./Recommended/recommended";
import SideBar from "./SideBar/SideBar";
import products from "./db/data";
import Card from "./components/Card";
const App = () => {
  const [selctedCategory, setSelectedCategory] = useState(null);
  const [query, setQuery] = useState("");
  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const filterItem = products.filter(
    (product) => product.title.toLowerCase().indexOf(query.toLowerCase()) !== -1
  );
  const handleChange = (e) => {
    setSelectedCategory(e.target.value);
  };
  const handleClick = (e) => {
    setSelectedCategory(e.target.value);
  };

  function filterddata(products, selected, query) {
    let filterData = products;

    if (query) {
      filterData = filterItem;
    }
    if (selected) {
      filterData = filterData.filter(
        ({ category, company, color, newPrice }) =>
          selected === category ||
          selected === company ||
          selected === color ||
          selected === newPrice
      );
    }
    return filterData.map(
      ({ img, star, newPrice, prevPrice, title, reviews }) => (
        <Card
          key={Math.random()}
          img={img}
          newPrice={newPrice}
          star={star}
          prevPrice={prevPrice}
          title={title}
          reviews={reviews}
        />
      )
    );
  }
  const result = filterddata(products, selctedCategory, query);

  return (
    <div>
      <SideBar handleChange={handleChange} />
      <Navigation handleInputChange={handleInputChange} query={query} />

      <Recommended handleClick={handleClick} />
      <Product result={result} />
    </div>
  );
};

export default App;
