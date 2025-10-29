import React, { useState } from "react";




function FeatureBrands({ Brands=[],  heading = "Featured Brands" }) {
const[startIndex, setStartIndex]=useState(0);
 const[visibleCount, setVisibleCount]=useState(4);

 const handleNext=()=>{
    if(startIndex + visibleCount < Brands.length){
         setStartIndex(startIndex + 1)
    }
 }

 const handlePrev=()=>{
    if(startIndex > 0){
        setStartIndex(startIndex - 1)
    }
 }
 
 const ShowBrands =Brands.slice(startIndex, startIndex +visibleCount  )



  return (
    <div className="featured-brands-main">
      <div className="featured-brand-container">
        <div className="BestDeals-heading-section">
          <div className="best-deal-heading">
            <div className="heading-text-container">{heading}</div>
          </div>
        </div> 


         <div className="brands-ad-container">
             <div className="brands-ad-holder">
                 {ShowBrands.map((brand,index)=>(
                  <div className="brand-ad-image" key={index}>
                     <div className="brand-picture-holder">
                         <img src={brand.image} alt={brand.name} />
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
  );
}

export default FeatureBrands;
