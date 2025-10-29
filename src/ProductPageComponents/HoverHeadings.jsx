import React from "react";

function HoverHeadings({
  hoverMobiles,
  mobAccessories,
  Laptops,
  Televison,        
  Featured,
}) {
  return (
    <div className="" style={{display:"flex", margin:"0px", padding:"0"}  }>
      <div className="mobiles-hov-section">
        {hoverMobiles.map((m, index) => {
          if (m === "Mobiles") {
            return (
              <a key={index} href="" className="hov-ele-heading">
                {m}
              </a>
            );
          } else {
            return (
              <a key={index} href="" className="normal-hov-txts">
                {" "}
                {m}{" "}
              </a>
            );
          }
        })}
      </div>

      <div className="mobiles-second-hov-section">
        {mobAccessories.map((m, index) => {
          if (
            m === "Mobile Accessories" ||
            m === "Smart Wearable Tech" ||
            m === "Health Care Appliances"
          ) {
            return (
              <a key={index} href="" className="hov-ele-heading">
                {m}
              </a>
            );
          } else {
            return (
              <a key={index} href="" className="normal-hov-txts">
                {" "}
                {m}{" "}
              </a>
            );
          }
        })}
      </div>
      <div className="mobiles-hov-section">
        {Laptops.map((m, index) => {
          if (
            m === "Laptops" ||
            m === "Desktop PCs" ||
            m === "Gaming & Accessories" ||
            m === "Computer Peripherals" ||
            m === "Tablets"
          ) {
            return (
              <a key={index} href="" className="hov-ele-heading">
                {m}
              </a>
            );
          } else {
            return (
              <a key={index} href="" className="normal-hov-txts">
                {" "}
                {m}{" "}
              </a>
            );
          }
        })}
      </div>

      <div className="mobiles-second-hov-section">
        {Televison.map((m, index) => {
          if (
            m === "Laptops" ||
            m === "Desktop PCs" ||
            m === "Gaming & Accessories" ||
            m === "Computer Accessories" ||
            m === "Computer Peripherals" ||
            m === "Tablets"
          ) {
            return (
              <a key={index} href="" className="hov-ele-heading">
                {m}
              </a>
            );
          } else {
            return (
              <a key={index} href="" className="normal-hov-txts">
                
                {m}
              </a>
            );
          }
        })}
      </div>

      <div className="mobiles-hov-section">
        {Featured.map((m, index) => {
          if (m === "Featured") {
            return (
              <a key={index} href="" className="hov-ele-heading">
                {m}
              </a>
            );
          }else{
             return(
              <a key={index} href="" className="normal-hov-txts">
                
                {m}
              </a>
   
             )
          }
        })}
      </div>
    </div>
  );
}

export default HoverHeadings;

// any of the elements in the element array i want to display HoverHeadings component , if mouse leaves i also want to not display the components when i hover  any element the svg should goes upwards
       