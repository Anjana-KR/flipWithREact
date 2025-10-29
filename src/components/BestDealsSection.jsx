import React, { useEffect, useState } from "react";
import { jsx } from "react/jsx-runtime";

function BestDealsSection({
  Products=[],
  heading = "best deals on appliances",
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(7);

  const handleNext =() => {
    if (startIndex + visibleCount < Products.length) {
       setStartIndex(startIndex + 1);
    }
  };
   const handlePrev =()=> { 
     if (startIndex > 0){
       setStartIndex(startIndex - 1)
     }                              
  };

  const ShowProducts = Products.slice(startIndex, startIndex + visibleCount);

  return (
    <div className="BestDeals-main-section">
      <div className="best-deals-main">
        <div className="best-deals-products">
          <div className="BestDeals-heading-section">
            <div className="best-deal-heading">
              <div className="heading-text-container">{heading}</div>
            </div>
          </div>

          <div className="best-product-deals-container">
            <div className="best-product-deals-main">
              {ShowProducts.map((product, index) => (
                <div className="products-deals  " key={index}>
                  <div className="products-image-text-container-main">
                    <a className="p-text-p-image-holder" href="">
                      <div className="product-and-name">
                        <div className="product-image-here">
                          <img src={product.image} alt={product.name} />
                        </div>
                      </div>

                      <div className="products-name-price">
                        <div className="Bproduct-name">{product.name}</div>
                        <div className="Bproduct-price"> {product.price} </div>
                      </div>
                    </a>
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
      </div>
    </div>
  );
}

export default BestDealsSection;
         