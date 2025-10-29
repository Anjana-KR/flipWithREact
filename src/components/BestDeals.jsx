import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'
 
  
  

function BestDeals({products=[], heading="Best deals on appliances"}) {
  const [startIndex, setStartIndex]=useState(0);
   const visibleCount=6;

    const handleNext =()=>{
      if(startIndex + visibleCount <products.length){
        setStartIndex(startIndex+1); 

      }
    };

     const handlePrev=()=>{
       if(startIndex > 0){
        setStartIndex(startIndex - 1);

       }
     };
 


 

  return (
    <div className='best-deals-container'>
        <div className="topDeals-heading">
             <div className="top-deals-text">{heading}</div>
        </div>
        
        <div className="Best-deals-products">
               <div className="best-products-container">

                {products.slice(startIndex, startIndex + visibleCount).map((product,index)=>( 
                     
             <div className="best-deals-product-holder" key={index}>
                           
                           <div className="best-image-text-container">
                               
                             <div className="best-deals-image-holder">

                                
                               <img src={product.image} alt={product.name} />  
  
                             </div>
                             <div className="best-product-text">
                               <div className="best-product-name">{product.name}</div>
                               <div className="best-product-price">{product.price}</div>
                                 
                             </div>            
                             

                           </div>
                         
                      </div>   
              

                ))}

               <button style={{borderRadius:"0 4px 4px 0"}} className='banner-btns to-next' onClick={handlePrev}> 
               <span className='btn-type-left'></span>               
   
            </button> 

            <button style={{borderRadius:"0 4px 4px 0"}} className='banner-btns-right to-next' onClick={handleNext}> 
             <span className='btn-type-right'></span> 
                     
            </button>             
                
               </div>  
        </div>  
        
    </div>  
  )  
}       
  
export default BestDeals
 

            