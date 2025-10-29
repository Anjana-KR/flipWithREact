import React, { useEffect, useState } from "react"; 
import Categories from "../components/Categories";

import PriceSlider from "./PriceSlider";

function Sidebar({ onFilterChange , onPriceChange}) {
  const [filters, setFilters] = useState({});
  const [openSection, setOpenSection] = useState({
    brand: true,
    ram: true,
    price:true 
  });
  const [searchTerm, setSearchTerm] = useState("");

  const toggleSection = (title) => {
    setOpenSection((prevState) => ({
      ...prevState,
      [title]: !prevState[title], 
    })); 
      
  };  

                         
  const mobilesDatas = [
    {
      title: "brand",
      options: ["Samsung", "Apple", "Oppo", "redmi", "Motorola"]
    },
    {
      title: "ram",
      options: ["4 GB", "6 GB", "8 GB"],
    },
    {
      title: "network type",
      options: ["4G", "5G"],
    },

    {
      title: "internal storage",
      options: ["128 - 255.9 GB", "256 GB & Above", "64 GB"],
    },
    {
      title: "type",
      options: ["smartphones"],
    },
    {
      title: "clock speed",
      options: ["2.5& Above"],
    },

    {
      title: "processor brand",
      options: ["Dimensty", "A16 Bionic Chip"],
    },
    {
      title: "operating system",
      options: ["Android", "iOS"],
    },
    {
      title: "speciality",
      options: [
        "Big storage",
        "Higher Peformance",
        "Long Lasting Battery ",
        "Selfie Camera",
      ],
    },
    {
      title: "sim type",
      options: ["Dual Sim"],
    },
    {
      title: "screen size",
      options: ["6.4 inch Above", "5-5.9 inch"],
    },
    {
      title: "number of cores",
      options: ["Octa core"],
    },
    {
      title: "price",
      options: [""],
    },

    {
      title: "discount",
      options: ["20% or more", "10% or more"],
    },
    {
      title: "customer ratings",
      options: ["4★ & above ", "3★ & above"],
    },
    {
      title: "primary camera",
      options: ["48 - 63.9 MP"],
    },
    {
      title: "secondery camera",
      options: ["21 MP & Above"],
    },
    {
      title: "offers",
      options: ["Special Price"],
    },
  ];

  const handleCheckBoxChange = (Category, value) => {
    setFilters((prevState) => {
      const selected = prevState[Category] || [];

      return {
        ...prevState,
        [Category]: selected.includes(value)
          ? selected.filter((v) => v !== value)
          : [...selected, value],
      };                                        
    });
  }; 

  useEffect(() => { 
    onFilterChange(filters);
      
  }, [filters]);

  return (
    <div className="product-filters-container">
      <div className="product-filters-holder">
        <div className="product-page-starting">
          <section className="f-categories">
            <div className="filters-texts">
              <div className="f-category-container">
                <span>Filters</span>
              </div>
          
              <div className="clear-all-top">
                <span
                  onClick={() => {
                    setFilters({});
                  }}
                > 
                  Clear All
                </span> 
              </div> 
            </div>
            <div className="">                               
              
              <div className="clear-contents">
                {Object.entries(filters).map(([category,value])=>{
                  if(Array.isArray(value)){
                    return value.map((val,i)=>{
                       return(
                      <div className="clear-contents-holder" key={`${category}-${i}`}>

                         <div className="intomark" onClick={()=>handleCheckBoxChange(category,val)}>
                           ✕
                         </div>
                         <div className="selected-mobilesData"> {val} </div>
                      </div>
                       )
                    })  
                  } 
                  
                   if(typeof value==="object" && value !==null){ 
                     return(
                      <div className="clear-contents-holder" key={category}>
                         <div className="intomark" onClick={()=>{setFilters((prev)=>{
                           const newfilters={...prev}
                           delete newfilters[category];
                            return newfilters;
                                   
                         })}}>  
                          ✕   
                         </div> 
                          <div className="selected-mobilesData">
                              {value.min} - {value.max}
                          </div>
                      </div>
                     )   
                   }
                    return null
                   
                })}   
              
                  
              </div>  
            </div>
          </section>
          <section className="f-categories">
            <div className="f-cat-text">
              <span>CATEGORIES</span>
            </div>
            <div className="mobiles-accessories">
              <span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 16 27"
                  xmlns="http://www.w3.org/2000/svg"
                  class="CGMB7B"
                >
                  <path
                    d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z"
                    fill="#878787"
                    class="CPYntE"
                  ></path>
                </svg>
              </span>
              <a href="">Mobile & Accessories</a>
            </div>
          </section> 
                      
          {mobilesDatas.map((mobData, index) => (
            <section className="filters-heading-con" key={index}>
              <div
                className="filter-head"
                onClick={() => {
                  toggleSection(mobData.title);
                }}
              >
                <div className="f-head-text">{mobData.title}</div>

                <svg
                  width="16"
                  height="27"
                  viewBox="0 0 16 27"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`ukzDZP rZzKt4  ${
                    openSection[mobData.title] ? "rotate-90" : ""
                  }`}
                >
                  <path
                    d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z"
                    fill="#878787"
                    class="SV+H35"
                  ></path>
                </svg>
              </div>

              {filters[mobData.title]?.length > 0 && (
                <div className="small-clear-all-container"
                onClick={()=>{
                  setFilters((prev)=>({
                    ...prev,
                    [mobData.title]:[],
                  }))
                }}
              
                > 
                  <div class="small-into">✕</div>
                  <div class="small-clear">
                    <span>Clear all</span>
                  </div>
                </div>
              )}                

              {openSection[mobData.title] && (
                <div className="CB-container">
                  {(() => { 
                    const title = mobData.title.toLowerCase();
                    if (title === "price") {
                      return <PriceSlider onPriceChange={(min,max)=>{
                        setFilters(prev=>({...prev, price: {min, max} }))
                        if(onPriceChange){
                          onPriceChange(min,max)
                        }
                      }}/>;    
                    } else if (title === "brand") {    
                      return (
                        <div>
                           <div className="brand-search">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 17 18"
                              class="zmbstL"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <g fill="#878787" fill-rule="evenodd">
                                <path
                                  class="JVQyl9"
                                  d="m11.618 9.897l4.225 4.212c.092.092.101.232.02.313l-1.465 1.46c-.081.081-.221.072-.314-.02l-4.216-4.203"
                                ></path>
                                <path
                                  class="JVQyl9"
                                  d="m6.486 10.901c-2.42 0-4.381-1.956-4.381-4.368 0-2.413 1.961-4.369 4.381-4.369 2.42 0 4.381 1.956 4.381 4.369 0 2.413-1.961 4.368-4.381 4.368m0-10.835c-3.582 0-6.486 2.895-6.486 6.467 0 3.572 2.904 6.467 6.486 6.467 3.582 0 6.486-2.895 6.486-6.467 0-3.572-2.904-6.467-6.486-6.467"
                                ></path>
                              </g>
                            </svg>  
                              
                            <input
                              type="text"
                              placeholder="Search Brand"
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                            />
                          </div>
                          <div className="brand-checkboxes">
                            {mobData.options
                              .filter((option) =>
                                option
                                  .toLowerCase()
                                  .includes(searchTerm.toLowerCase())
                              )
                              .map((option, i) => {
                                const inputId = `${mobData.title}-${i}`;

                                return (
                                  <label htmlFor={inputId} className="cb-label">
                                    <input
                                      type="checkbox"
                                      checked={
                                        filters[mobData.title]?.includes(
                                          option
                                        ) || false
                                      }
                                      onChange={() =>
                                        handleCheckBoxChange(
                                          mobData.title,
                                          option
                                        )
                                      }
                                    />

                                    <div className="cb-box"></div>
                                    <div className="checkbox-text">
                                      {option}
                                    </div>
                                  </label>
                                );
                              })}
                          </div>
                        </div>
                      );
                    }

                    return mobData.options
                      .filter((option) => option.trim() !== "")
                      .map((option, i) => {
                        const inputId = `${mobData.title}-${i}`;

                        return (
                          <label key={i} htmlFor={inputId} className="cb-label">
                            <input
                              type="checkbox"
                              checked={
                                filters[mobData.title]?.includes(option) ||
                                false
                              }
                              onChange={() =>
                                handleCheckBoxChange(mobData.title, option)
                              }
                            />
                                                  
                            <div className="cb-box"></div>
                            <div className="checkbox-text">{option}</div>  
                          </label>
                        );
                      });
                  })()}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Sidebar;
  
