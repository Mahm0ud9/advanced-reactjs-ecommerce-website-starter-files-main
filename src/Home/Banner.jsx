import React, { useState } from "react";
import productData from "../products.json";
import { Link } from "react-router-dom";
import SelectedCategory from "../Components/SelectedCategory";
const title = (
  <h2>
    Search Your One From <span>Thousand</span> Of Products
  </h2>
);
const desc = "We have the largest collection of products";
const bannerList = [
  {
    iconName: "icofont-users-alt-4",
    text: "1.5 Million Customers",
  },
  {
    iconName: "icofont-notification",
    text: "More then 2000 Marchent",
  },
  {
    iconName: "icofont-globe",
    text: "Buy Anything Online",
  },
];

export default function Banner() {
  const [searchInput, setSearchInput] = useState("");
  const [filterdProducts, setFilterdProducts] = useState(productData);
  // search functionality
  const handelSearch = (e) => {
    const searchTerm = e.target.value;
    setSearchInput(searchTerm);
    // filtering products based on search
    const filterd = productData.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilterdProducts(filterd);
  };
  return (
    <div className="banner-section style-4">
      <div className="container">
        <div className="banner-content">
          {title}
          <form>
            <SelectedCategory select={"all"} />
            <input
              type="text"
              name="search"
              id="search"
              placeholder="Search your product"
              value={searchInput}
              onChange={handelSearch}
            />
            <button type="submit">
              <i className="icofont-search"></i>
            </button>
          </form>
          <p>{desc}</p>
          <ul className="lab-ul">
            {searchInput &&
              filterdProducts.map((product, idx) => (
                <li key={idx}>
                  <Link to={`/shop/${product.id}`}>${product.name}</Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
