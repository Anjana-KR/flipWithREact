 import React, { useEffect, useState } from 'react'
  import aliaLive from'../assets/images/aliaLiveNow.png'
  import flightOffer from '../assets/images/flightOffer.png'
  import HomeItems from '../assets/images/HomeItems.png'
  import samBanner from '../assets/images/SamsungBanner.png'
  import MixerOffer from '../assets/images/MixerOffer.png'
  import NothingPhone from '../assets/images/NothingPhone.png'

  

 
 function OfferTop() {

  const bannerImages=[
     aliaLive,
     flightOffer,
     samBanner,
     MixerOffer,
     NothingPhone
  ];

   const [currentIndex , setCurrentIndex]= useState(0);
 
   useEffect(()=>{
     const interval =setInterval(()=>{

      setCurrentIndex((prevIndex)=>{
        return   prevIndex=== bannerImages.length -1 ?  0 : prevIndex + 1
      })
     },2000);  
      return ()=>clearInterval(interval);
             
   },[bannerImages.length]);


   

   
   return (
     <div style={{}} className='offer-section'>
        <div className="offer-section-start">
           <div className="scroll-section">
             <div className="banner-img-container">
                <img src={bannerImages[currentIndex]}
                
                className='banner-img' alt={`Banner ${currentIndex + 1 }`} />
                 
             </div>
           </div>
            <button style={{borderRadius:"0 4px 4px 0"}} className='banner-btns'>
               <span className='btn-type-left'></span>

            </button>

            <button style={{borderRadius:"0 4px 4px 0"}} className='banner-btns-right'>
               <span className='btn-type-right'></span>

            </button>
             <div className="carousel-icon">
                 <div className='icon-carousal'>
                  
                 </div>
             </div>

        </div>
       
     </div>
   )
 }
 
 export default OfferTop
 
