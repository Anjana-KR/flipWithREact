 import React from 'react'
 
 function FashionTrend( {heading="", products=[] }) {
   return (
     <div className='fashion-trend-container'>
         <div className="fashion-trend-holder">
             <a href="" className="fashion-deals-head">
          <div className="fashion-deals-heading-holder">
            <div className="fashion-heading">{heading}</div>

            <div className="blue-arow">
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 17 17"
                style={{ margin: "4px" }}
              >
                <path
                  d="m6.627 3.749 5 5-5 5"
                  stroke="#FFFFFF"
                  stroke-width="1.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>
              </svg>
            </div>
          </div>
        </a>
         <div className="fashion-p-holder">
              { products.map((product,index)=>(
                <div className="fashion-p-main" key={index}>
                   <div className="f-ad-and-text">
                     <div className="fashion-img-txt-container">
                         <a className="fashion-img-txt-main-holder">
                             <div className="f-img-text-last-container">

                                 <div className="FPimage-holder">
                                    <div className="FPimage">
                                        <img src={product.image} alt={product.title} />
                                    </div>
                                 </div>

                                  <div className="fashion-texts">
                                 <div className='fashion-ad-heading'> {product.title} </div>
                                 <div className='fashion-offer'> {product.offer} </div>
                                 </div>
                             </div>

                         </a>
                     </div>
                         

                   </div>
                </div>

              ))}
             
               
         </div>



         </div>
       
     </div>
   )
 }
 
 export default FashionTrend
 