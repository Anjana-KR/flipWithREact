import React from "react";

function FadshionTopDeals({ heading = "Fashion's Top Deals", Fdeals = [] }) {
  return (
    <div className="fashion-deals-main">
      <div className="fashion-deals-holder">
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

        <div className="fashion-deals-ad-container">
          { Fdeals.map((deals,index)=>(
            <div className="fashion-deals-ad-holder" key={index}>
            <div className="fashion-text-image-container">
              <div className="fashion-text-image-container-holder">
                <a href="" className="F-image-text-container">
                  <div className="fashion-property-holder"> 
                    <div className="f-image-holder">
                      <img src={deals.image} alt={deals.title} />
                    </div>
                  </div>

                   <div className="fashion-texts">
                                 <div className='fashion-ad-heading'> {deals.title} </div>
                                 <div className='fashion-offer'> {deals.offer} </div>
                    </div>
                </a>
              </div>
            </div>
          </div>
          ))
          
          }

         

         
        </div>
      </div>
    </div>
  );
}

export default FadshionTopDeals;
