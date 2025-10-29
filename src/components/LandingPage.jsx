import { useState } from "react";

import Header from "./Header";

import Categories from "./Categories";

import OfferTop from "./OfferTop";
import TopDeals from "./TopDeals";
import productsData from "../data/TopDealsProducts.json";
import TopdealsLeftAd from "./TopdealsLeftAd";
import ThirdADsection from "./ThirdADsection";

import ADimages from "../data/adProducts.json";
import ProductADimages from "../data/NewAdProducts.json";
import BestProducts from "../data/BestDealsProducts.json";
import BestDealsSection from "./BestDealsSection";
import Simpleoffer from "./Simpleoffer";
import FeatureBrands from "./FeatureBrands";

import BrandsAD from "../data/Brands.json";

import NewFashions from "../data/NewFashion.json";
import HomeADs from "../data/HomeAD.json";
import FashionTrend from "./FashionTrend";
import ShopYourFashion from "./ShopYourFashion";

import SmallAD from "../data/SmallAD.json";
// import essential from "./data/Essential.json";
import essential from "../data/Essential.json"
function LandingPage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <div className="container">
        <div className="mainContainer"> 
              
          <Categories/> 
                
          <OfferTop />
        

          <div className="top-deals-ad">
            <TopDeals products={productsData} />
            <TopdealsLeftAd />
          </div>   

          <ThirdADsection offerProducts={ADimages} />
          <ThirdADsection offerProducts={ProductADimages} />

          <BestDealsSection
            Products={BestProducts}
            heading="Best deals on appliances"   
          />

          <Simpleoffer products={SmallAD} />
          <FeatureBrands Brands={BrandsAD} heading="Featured Brands" />

          <div className="fashion-section">
            <FashionTrend
              heading="Shop your favorites"
              products={NewFashions}
            />
            <FashionTrend heading="Festive Home Delights" products={HomeADs} />
            <ShopYourFashion />
          </div>

          <Simpleoffer products={essential} />

          <ThirdADsection offerProducts={ADimages} />

        </div>
      </div>

     
    </>
  );
} 

export default LandingPage;               
  