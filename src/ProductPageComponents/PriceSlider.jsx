import React, { useState } from "react";

function PriceSlider({onPriceChange}) {

   const[minPrice, setMinPrice]= useState(1000);
   const [maxPrice,setMaxPrice]= useState(100000);

   const handleMinChange=(e)=>{
    const newMin=Number(e.target.value);
    setMinPrice(newMin);
    onPriceChange(newMin,maxPrice);

       
   }
    const handleMaxChange=(e)=>{
       const newMax=Number(e.target.value);
       setMaxPrice(newMax)
       onPriceChange(minPrice,newMax);
    };



    

  return (
    <div>
      <div className="priceRange">
        <div className="first-range"></div>
        <div className="second-range"></div>
      </div>

      <div className="price-line">

        <div className="price-line-main">
              <div className="left-round">
          <input
            type="range"
            className="l-round"
            min="10000"
            max="60000"
            step={1} 
            value={minPrice}
            onChange={handleMinChange}

          />
          
        </div>
         <div className="right-round">
             <input
            type="range"
            className="r-round"
            min="10000" 
            max="60000"
            step={1}
             value={maxPrice}
             onChange={handleMaxChange}
          />
         </div>
        </div>

        <div className="fade-line"></div>
        <div className="blue-p-line"></div>
       
      </div>
      <div className="dot-section">
         <div className="dots-here"></div>
         <div className="dots-here"></div>
         <div className="dots-here"></div> 
         <div className="dots-here"></div>
         <div className="dots-here"></div>
         <div className="dots-here" style={{width:"0px"}}></div>

      </div>
       <div className="min-max-select">
         <div className="min-box">
          
           <select name="" className="min-select" id=""
            value={minPrice}
            onChange={handleMinChange}
           
           >
             <option value="Min">Min</option>
             <option value="10000">₹10000</option>
             <option value="15000">₹15000</option>
             <option value="20000">₹20000</option>
             <option value="30000">₹30000</option>
           
            
 
           </select>
            <div className="to"></div>

           <select name="" className="min-select" id=""
            value={maxPrice} onChange={handleMaxChange}>
             <option value="Max">₹30000+</option>
            
             <option value="10000">₹10000</option>
             <option value="15000">₹15000</option>
             <option value="20000">₹20000</option>
             <option value="30000">₹30000</option>
               
        
           </select> 
         

           
         </div>
         
       </div>
    </div>
  );
} 

export default PriceSlider; 
          

 