
 import React from 'react'
  import Watch from '/purpleADproducts/PDwatch.webp';
  import Shoes from '/purpleADproducts/PDshoes.webp';
  import Suitcase from   '/purpleADproducts/PDsuitcase.webp';
  import shirts from '/purpleADproducts/PDshirts.webp'


   
 function Simpleoffer({products=[]}) {
    
   
 
   return (
     <div className='smallPurple-ad'>
         <div className="small-purple-ad-main">
              <div className="smallpurple-ad-holder">

                {products.map((ads,index)=>{
                   
                   return(
                     <div className="small-ad-image-holder" key={index}>
                      <div className="purple-samll-ad-holder">
                          <div className="purple-ad-image">
                             <img src={ads.image} alt={`product ${index +1}`} />
                          </div>
                        
                      </div>
                 </div>   
 
                )})} 
 
              </div>
         </div>
       
     </div>
   )
 }
  
 export default Simpleoffer
 