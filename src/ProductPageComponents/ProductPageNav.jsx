import React, { useState } from "react";
import HoverHeadings from "./HoverHeadings";

const elements = [
  "Electronics",
  "TVs & Appliances",
  "Men",
  "Women", 
  "Baby & Kids", 
  " Home & Furniture",
  "Sports,Books & More",
  "Flights OfferZone",
];   
  const hoverMobiles=["Mobiles","Mi","Realme","Samsung","Infinix","OPPO","Apple","Vivo","Honor","Asus","Poco X2","realme Narzo 10","Infinix Hot 9","IQOO 3","Iphone SE","realme Narzo 10A","Motorola g8 power lite"];
  
   const hovAccessories=["Mobile Accessories","Mobile cases","Headphones & Headsets","Power Banks","Screenguards","Memory Cards","Smart Headphones","Mobile Cables","Mobile Charges","Smart Wearable Tech","Smart Watches","Smart Glasses (VR)","Smart Brands","Health Care Appliances","Bp Monitors","Weighing Scale"]

  const hoverLaptop=["Laptops","Gaming Laptops","Desktop PCs","Gaming & Accessories","Computer Accessories","External Hard Disks","Pendrives","Laptop Skins & Deals","Laptop Bags","Mouse","Computer Peripherals","Printers & Ink Cartridges","Monitors","Tablets","Apple Ipads"]

   const television=["Televisons","Speakers","Home Audio Speakers", "Home Theaters" ,"Soundbars" ,"Bluetooth Speakers","DTH Set Top Box","Smart Home Automation","Google nest","Camera","Camera" ,"DSLR & Mirrorless","Compact & Bridge Cameras","Sports & Action" ,"Camera Accessories","Lens","Tripod","Network Components","Routes"]


const Featured=["Featured","Google Assistant Store","Laptops on Buyback Guarantee","Flipkart SmartBuy","Li-Polymer Power Banks","Sony PS4 Pro & Slim","Apple Products","Microsoft Store","Lenovo Phab Series",",JBL Speakers","Smartphones On Buyback Guarantee","Philips","Dr. Morepen","Complete Mobile Protection","Mobiles No Cost EMI","Huawei Watch Gt 2e Smart Watch"]

 

 
function ProductPageNav() {
    const [isHovered,setHovered]=useState(false);
    const[hoverIndex,setHoverIndex]=useState(null);
     
  return (
    <div className="p-page-nav" onMouseLeave={()=>{
      setHovered(false)
      setHoverIndex(null)
      }}>
       
      <div className="p-nav-holder">
        <div className="p-nav-with-margin">
          {elements.map((item, index) => {
            return (
              <span key={index}
               onMouseEnter={()=>{
                setHovered(true); 
                setHoverIndex(index); 
                
 
               }}  
                className={`elements-name${hoverIndex===index ? " show-active" : ""} `}
              > 
                {item}    
                <svg
                  width="4.7"
                  height="8"
                  viewBox="0 0 16 27"
                  xmlns="http://www.w3.org/2000/svg"
                  className="arow-up"
                >
                  <path
                    d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z"
                    fill="#grey"
                    class="CPYntE"
                  ></path>
                </svg>
              </span>
            
              
            );
          })}  

            {isHovered && (
             <div className="main-container-hov"
             onMouseEnter={()=>setHovered(true)}
             onMouseLeave={()=>setHovered(false)} 
             >
              <HoverHeadings  hoverMobiles={hoverMobiles} mobAccessories={hovAccessories} Laptops={hoverLaptop} Televison={television}  Featured={Featured} />

             </div>
 
            )}
             

        </div>
                
        
        
      </div>
        
     
     
    </div>
    
  );
}  
    

export default ProductPageNav;
 
// when i hover the element container i want to change the color of  selected element and same time the arow need to rotate upwords both wanna happen when i hover  the  span tag only                       