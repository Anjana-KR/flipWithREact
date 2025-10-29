
import React from 'react'
import firstLogo from '../assets/images/firstCatLogo.png'
import TabAndMob from  '../assets/images/TabAndMob.png'
import fasionIcon from '../assets/images/fashionIcon.png'
import downArow from '../assets/images/downArow.svg'
import electronicsIcon  from '../assets/images/electronicsIcon.png';
 import furniture from '../assets/images/HomeItems.png';
 import tv from '../assets/images/tvWahing.png';
 import Flights from '../assets/images/flights.png';
 import Toys from '../assets/images/Toys.png' ;
 import grocery from '../assets/images/TeaPowdeer.png'

function Categories() {
  return (
    <div className='category-scroll'>

        <div className="categories-container">
            <div className="categories-main">
                <div className="categories-holder">
                     <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={firstLogo} alt="" />
                             </div>
                             <span className='categories-text'>Minutes</span>
                        </div>
                     </a>

                     <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img  src={TabAndMob} alt="" />
                             </div>
                             <span className='categories-text'>Mobiles & Tablets</span> 
                        </div>
                     </a>

                     <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={fasionIcon} alt="" />
                             </div>
                             <span className='categories-text'>Fashion
                                <span className='small-arow-down'>
                                    <img src={downArow} alt="" />
                                </span>
                             </span>
                        </div>
                     </a>
        
                  <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={electronicsIcon} alt="" />
                             </div>
                             <span className='categories-text'>
                                Electronics
                                <span className='small-arow-down'>
                                  <img src={downArow} alt="" />
                                </span>
                             </span>        
                        </div> 
                     </a>      
        
 
                       <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={furniture} alt="" />
                             </div>
                             <span className='categories-text'>
                                 Home & Furniture 
                                <span className='small-arow-down'>
                                  <img src={downArow} alt="" />
                                </span>
                             </span>        
                        </div> 
                     </a>

                     <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={tv} alt="" />
                             </div>
                             <span className='categories-text'>
                                 TVs & Appliances
                                
                             </span>        
                        </div> 
                     </a>

                     <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={Flights} alt="" />
                             </div>
                             <span className='categories-text'>
                               Flight Bookings
                                
                             </span>        
                        </div> 
                     </a>

                      <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={Toys} alt="" />
                             </div>
                             <span className='categories-text'>
                               Beauty , Food..
                                <span className='small-arow-down'>
                                  <img src={downArow} alt="" />
                                </span>
                             </span>        
                        </div> 
                     </a>

                      <a href="" className='category-images'>
                        <div style={{textAlign:"center"}}>
                             <div className='cate-img-holder'>
                                <img src={grocery} alt="" />
                             </div>
                             <span className='categories-text'>
                               Grocery 
                                 
                             </span>        
                        </div> 
                     </a>

     
                </div>

            </div>


        </div>
        
    </div>       
  )
}

export default Categories
  