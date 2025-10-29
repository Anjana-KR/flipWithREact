import React from "react";
import { useState } from "react";

// import ratingStar from "../assets/images/rstingStar.png";
import ratingStar from "../assets/images/RatingStar.svg";

import fAssured from "../assets/images/Fassured.png";

function ProductShowingAside({ data, filters, priceRange }) {
  const [selectedSort, setSelectedSort] = useState("Popularity");
  const sortOptions = [
    "Popularity",
    "Price -- Low to High",
    "Price -- High to Low",
    "Newest First",
  ];

  const filteredData = data.filter((item) => {
    if (!filters || typeof filters !== "object") return true;

    const matchFilters = Object.entries(filters).every(
      ([category, selectedOptions]) => {
        if (category === "price") return true;

        if (!Array.isArray(selectedOptions) || selectedOptions.length === 0)
          return true;

        const key = category.toLowerCase();

        const itemValue =
          item[key]?.toString().toLowerCase() ||
          item[key.replace(/\s+/g, "")]?.toString().toLowerCase() ||
          item[key.replace(/\s/g, "_")]?.toString().toLowerCase() ||
          "";

        return selectedOptions.some(
          (selected) => selected.toString().toLowerCase() === itemValue
        );
      }
    );

    const matchPrice =
      !filters.price ||
      (item.price >= filters.price.min && item.price <= filters.price.max);

    return matchFilters && matchPrice;
  });

  console.log("data before filtering", data);

  // const filteredData = data.filter((item) => {
  //   if (!filters || typeof filters !== "object") return true;

  //   return Object.entries(filters).every(([category, selectedOptions]) => {
  //     if (!Array.isArray(selectedOptions) || selectedOptions.length === 0)
  //       return true;

  //     return selectedOptions.includes(item[category]);
  //   });

  //    const matchprice=item.price>=priceRange.min && item.price<=priceRange.max

  //    return matchFilters && matchPrice;
  // });

  const storedData = [...filteredData].sort((a, b) => {
    if (selectedSort === "Popularity") {
      return b.rating - a.rating;
    } else if (selectedSort === "Price -- Low to High") {
      return a.price - b.price;
    } else if (selectedSort === "Price -- High to Low") {
      return b.price - a.price;
    } else if (selectedSort === "Newest First") {
      return new Date(b.releaseDate) - new Date(a.releaseDate);
    } else {
      return 0;
    }
  });

  return (
    <div className="display-product-container">
      <div className="display-page-top">
        <div className="display-p-page-starting">
          <div className="display-direction">
            <div className="d-d-text">
              <a href="">Home</a>
              <svg
                width="20"
                height="7"
                viewBox="0 0 16 27"
                xmlns="http://www.w3.org/2000/svg"
                class="sfneHK"
              >
                <path
                  d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z"
                  fill="#878787"
                  class="wMLTcO"
                ></path>
              </svg>
            </div>

            <div className="d-d-text">
              <a href="">Mobiles & A...</a>

              <svg
                width="20"
                height="7"
                viewBox="0 0 16 27"
                xmlns="http://www.w3.org/2000/svg"
                class="sfneHK"
              >
                <path
                  d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z"
                  fill="#878787"
                  class="wMLTcO"
                ></path>
              </svg>
            </div>

            <div className="d-d-text">
              <a href="">Mobiles</a>
            </div>
          </div>

          <div className="d-mob-and-counts">
            <h1 className="products-counts">SamSung</h1>
            <span className="p-counts">
              (Showing 1 – 10 products of 10 products)
            </span>
          </div>

          <div className="sort-section">
            <span className="sort-by">Sort By </span>

            {sortOptions.map((option) => (
              <div
                className={`sort-elements ${
                  selectedSort === option ? "active-sort" : ""
                }`}
                onClick={() => setSelectedSort(option)}
              >
                {option}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* show mobiles details */}

      {storedData.map((p, index) => (
        <div className="display-mobiles-container" key={index}>
          <div className="mobiles-display-page-holder">
            <a href="" className="main-mob-page">
              {/* image and compare icon */}
              <div className="display-p-image-container">
                <div className="d-img-holder">
                  <div className="d-img-holder-main">
                    <img src={p.image} alt={p.name} />
                  </div>
                </div>
                <div className="d-compare-holder">
                  <span className="d-p-checkB">
                    <label htmlFor="">
                      <input type="checkbox" />
                      <div className="d-space"></div>
                    </label>
                  </span>
                  <label htmlFor="" className="d-p-compare-text">
                    Add to Compare
                  </label>
                </div>
                <div className="d-whishlist">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="N1bADF"
                    width="16"
                    height="16"
                    viewBox="0 0 20 16"
                  >
                    <path
                      d="M8.695 16.682C4.06 12.382 1 9.536 1 6.065 1 3.219 3.178 1 5.95 1c1.566 0 3.069.746 4.05 1.915C10.981 1.745 12.484 1 14.05 1 16.822 1 19 3.22 19 6.065c0 3.471-3.06 6.316-7.695 10.617L10 17.897l-1.305-1.215z"
                      fill="##c2c2c2;"
                      class="x1UMqG"
                      stroke="#FFF"
                      fill-rule="evenodd"
                      opacity=".9"
                    ></path>
                  </svg>
                </div>
              </div>

              {/* starting of details section */}

              <div className="display-p-details-container">
                <div className="display-product-full-details">
                  <div className="d-product-name">{p.name}</div>
                  <div className="d-p-rating">
                    <span style={{ position: "relative" }}></span>
                    <div className="rating-box">
                      4.4
                      {p.rating}
                      <img src={ratingStar} alt="" />
                    </div>
                    <span className="rating-box-related-text">
                      <span className="rating-small-text">{p.ratings}</span>
                      <span className="rating-small-text">{p.reviews}</span>
                    </span>
                  </div>
                </div>

                <div className="display-p-lists">
                  <ul className="display-p-ul">
                    <li className="display-p-li">{p.ramCapacity}</li>
                    <li className="display-p-li">{p.display}</li>
                    <li className="display-p-li">{p.cameraQ}</li>
                    <li className="display-p-li">{p.battery}</li>
                    <li className="display-p-li">{p.processor}</li>
                    <li className="display-p-li">{p.waranty}</li>
                  </ul>
                </div>
              </div>

              <div className="display-product-price-con">
                <div className="d-p-price">
                  <div className="d-main-price-holder">{p.price}</div>
                  <div className="p-old-price">₹{p.oldPrice}</div>

                  <div className="d-p-offer">{p.discount}</div>
                </div>

                <div className="f-assured">
                  <img src={fAssured} alt="flipkart assured" />
                </div>

                <div className="dicount-sale-text">
                  <div className="d-p-discount-text">
                    <div className="top-discount">Top Discount of the Sale</div>
                  </div>
                </div>
                <div className="exchange-container">
                  <div className="exchange-main">
                    <div className="exchange-upto">Upto</div>
                    <div className="exchange-upto"> {p.exchangePrice}</div>
                    <div className="exchange-upto">Off on Exchange</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductShowingAside;
    
 