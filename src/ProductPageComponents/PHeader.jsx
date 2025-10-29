import React, { useEffect, useState } from "react";
import logoImg from "../assets/images/logo.svg";
import flipWhiteLogo from "../assets/images/flipWiteLogo.png";
import plus from "../assets/images/plusLogo.png";

function PHeader() {
  const searchBrands = ["Samsung", "Apple", "Oppo", "Motorola", "redmi"];
  const [showSearchlist, setShowSearchList] = useState(false);
    const [searchTerm, setSearchTerm] = useState(""); 


  const handleSearchClick = () => {
    setShowSearchList(true);
  };

  useEffect(() => { 
    const handleClickOutside = (e) => {                
      if (!e.target.closest(".P-page-search-con")) {
        setShowSearchList(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);
  
   const filterBrands=searchBrands.filter((brand)=>
  brand.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a,b)=>{
    const startsA=a.toLowerCase().startsWith(searchTerm.toLowerCase());
    const startsB=b.toLowerCase().startsWith(searchTerm.toLowerCase());
    if(startsA && !startsB) return -1;
    if(!startsA && startsB) return 1;
     return a.localeCompare(b);
  })  
 
  const handleFocus = () => { 
    setShowSearchList(true);
  };      

 
  return (
    <div className="product-page-header">
      <div className="p-page-header-space"></div> 
      <div className="p-page-elements-container">
        <div className="p-header-logo-container">
          <div className="flipLogo-section-main">
            <a href="" className="p-page-logo">
              <img
                style={{ width: "75px" }}
                className="flipwhite-logo" 
                src={flipWhiteLogo}
                alt="FlipLogo"
              />
            </a>

            <a href="" className="f-logo-plus">
              Explore
              <span className="f-logo-plus-text">Plus</span>
              <img style={{ width: "10px" }} src={plus} alt="" />
            </a>
          </div>
        </div>

        {/* search area */} 
        <div className="P-page-search-con"> 
          <form action="" className="header-from-search">
            <div
              className="input-and-lens-container"
              onClick={handleSearchClick}
            >
              <div className="search-text-here">
                <input
                 value={searchTerm}
                 onChange={(e)=>{
                   setSearchTerm(e.target.value);
                   setShowSearchList(true)
                 }
                  

                 
                 }
                 onFocus={handleFocus}
                  type="search"
                  placeholder="Search for products, brands and more"
                />
              </div>

              <button className="p-lens-btn">
                <svg
                  width="20"
                  height="20"     
                  viewBox="0 0 17 18"
                  class=""
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g fill="#2874F1" fill-rule="evenodd">
                    <path
                      class="EwE-Fa"
                      d="m11.618 9.897l4.225 4.212c.092.092.101.232.02.313l-1.465 1.46c-.081.081-.221.072-.314-.02l-4.216-4.203"
                    ></path>    
                    <path
                      class="EwE-Fa"
                      d="m6.486 10.901c-2.42 0-4.381-1.956-4.381-4.368 0-2.413 1.961-4.369 4.381-4.369 2.42 0 4.381 1.956 4.381 4.369 0 2.413-1.961 4.368-4.381 4.368m0-10.835c-3.582 0-6.486 2.895-6.486 6.467 0 3.572 2.904 6.467 6.486 6.467 3.582 0 6.486-2.895 6.486-6.467 0-3.572-2.904-6.467-6.486-6.467"
                    ></path>
                  </g>
                </svg> 
              </button>    
            </div>  
             
            {/* here is the search list start */}
            
            {showSearchlist && (  
              <ul className="display-search-contents">
                {filterBrands.map((brand, index) => (
                  <li className="search-lists" key={index}>  
                    <div> 
                      <a href="#" className="searchlist-a">
                        <div className="search-brand-names"> {brand} </div>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div> 

        {/* login */}

        <div className="p-page-login">
          <div className="p-login-holder">
            <div className="p-login-holder-main">
              <a href="" className="P-login-text">
                Login
              </a>
            </div>
          </div>
        </div>

        {/* seller area */}

        <div className="p-seller-con">
          <a href="">Become a Seller</a>
        </div>

        <div className="p-more-con">
          <div className="p-more-text-con">
            <div className="p-more-text">More</div>

            <svg
              width="4.7"
              height="8"
              viewBox="0 0 16 27"
              xmlns="http://www.w3.org/2000/svg"
              class="Wto0b0"
            >
              <path
                d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z"
                fill="#fff"
                class="-dC5Le"
              ></path>
            </svg>
          </div>
        </div>

        <div className="p-cart-con">
          <div className="p-cart-and-text">
            <a href="" className="p-cart-main">
              <svg
                class="GAbRIN"
                width="14"
                height="14"
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  class="cziJ98"
                  d="M15.32 2.405H4.887C3 2.405 2.46.805 2.46.805L2.257.21C2.208.085 2.083 0 1.946 0H.336C.1 0-.064.24.024.46l.644 1.945L3.11 9.767c.047.137.175.23.32.23h8.418l-.493 1.958H3.768l.002.003c-.017 0-.033-.003-.05-.003-1.06 0-1.92.86-1.92 1.92s.86 1.92 1.92 1.92c.99 0 1.805-.75 1.91-1.712l5.55.076c.12.922.91 1.636 1.867 1.636 1.04 0 1.885-.844 1.885-1.885 0-.866-.584-1.593-1.38-1.814l2.423-8.832c.12-.433-.206-.86-.655-.86"
                  fill="#fff"
                ></path>
              </svg>
              <span>Cart</span>
            </a>
          </div>
        </div>
      </div>
      <div className="space-element"></div>
    </div>
  );
}

export default PHeader;
    