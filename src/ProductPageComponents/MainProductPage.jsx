// import React, { useEffect } from "react";
// import Header from "../components/Header";
// import ProductPageNav from "./ProductPageNav";
// import Sidebar from "./Sidebar";

// import "../productPage.css";
// import PHeader from "./PHeader";
// import ProductShowingAside from "./ProductShowingAside";
// import mobilesData from "../data/MobilesData.json";
// import { useState } from "react";

   
         

// function MainProductPage() {

//    const [filters,setfilters]=useState({});

//   const handleFilterChange=(newFilter)=>{
//      console.log("filters from sidebar",newFilter);
//      setfilters(newFilter)
//   }  
//    const [priceRange, setPriceRange] = useState({ min: 10000, max: 60000 });

//   const handlePriceChange = (min, max) => {
//     setPriceRange({ min, max });
//   };

//     useEffect(() => {
//     onPriceChange(min, max);
//   }, [min, max]); 
    
//   return (        
//     <div>
     
//       <div className="products-content-page">
       
//          <Sidebar onFilterChange={handleFilterChange} onPriceChange={handlePriceChange} />
         
//         <ProductShowingAside data={mobilesData} filters={filters} priceRange={priceRange} /> 
//       </div>
//     </div>  
//   );
// }

// export default MainProductPage;
                                   

import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import ProductPageNav from "./ProductPageNav";
import Sidebar from "./Sidebar";
import "../productPage.css";
import PHeader from "./PHeader";
import ProductShowingAside from "./ProductShowingAside";
import mobilesData from "../data/MobilesData.json";

function MainProductPage() {
  const [filters, setFilters] = useState({});
  const [priceRange, setPriceRange] = useState({ min: 10000, max: 60000 });

 
  const handleFilterChange = (newFilter) => {
    console.log("Filters from Sidebar:", newFilter);
    setFilters(newFilter); 
  };


  const handlePriceChange = (min, max) => {
    setPriceRange({ min, max });
  };

  useEffect(() => {
    console.log("Price Range Updated:", priceRange);
  }, [priceRange]);  

  return (
    <div>
       <PHeader/>
       <ProductPageNav/>
      <div className="products-content-page">
        <Sidebar
          onFilterChange={handleFilterChange}
          onPriceChange={handlePriceChange}
        />
        <ProductShowingAside
          data={mobilesData}
          filters={filters}
          priceRange={priceRange}
        /> 
      </div>
    </div>
  );
}

export default MainProductPage;
