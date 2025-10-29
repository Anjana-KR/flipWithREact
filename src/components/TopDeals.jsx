import React from "react";
import { useState } from "react";
import { useRef } from "react";

function TopDeals({ products = [], heading = "Best deals on smartphones" }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 6;

  const handleNext = () => {
    if (startIndex + visibleCount < products.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <div className="top-deals-container">
      <div className="topDeals-heading">
        <div className="top-deals-text">{heading}</div>
      </div>
      <div className="top-deals-products">
        <div className="top-products-container">
          {products
            .slice(startIndex, startIndex + visibleCount) 
            .map((product, index) => (
              <div className="top-deals-product-holder" key={index}>
                <div className="product-image-text-container">
                  <img
                    className="productImage"
                    src={product.image}
                    alt={product.name} 
                  />

                  <div className="product-text">
                    <div className="product-name">{product.name}</div>
                    <div className="product-price">{product.price}</div>
                  </div>
                </div>
              </div>  
            ))}
        </div>

        <button
          style={{ borderRadius: "0 4px 4px 0" }}
          className="banner-btns to-next"
          onClick={handlePrev}
        >
          <span className="btn-type-left"></span>
        </button>

        <button
          style={{ borderRadius: "0 4px 4px 0" }}
          className="banner-btns-right to-next"
          onClick={handleNext}
        >
          <span className="btn-type-right"></span>
        </button>
      </div>
    </div>
  ); 
}

export default TopDeals;

