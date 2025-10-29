
import React from 'react'

function ThirdADsection({offerProducts=[]}) {
  return (
    <div className='first-purple-ad'>
       <div className="purple-ad">
               <div className="ad-container">
                 {offerProducts.map((offer,index)=>{
                  return(
                   <div className="ad-img-container">
                    <img src={offer.image} alt={offer.name} />  
                  </div>

                 )})}

               </div>
       </div>                  

    </div>  
  )
}

export default ThirdADsection
 
         