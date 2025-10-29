import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import './productPage.css'
import Header from "./components/Header";
import Footer from "./components/Footer";
import Categories from "./components/Categories";

import Carousel from "./components/Carousal";
import OfferTop from "./components/OfferTop";
import CurtainRaiser from "./components/CurtainRaiser";
import TopDeals from "./components/TopDeals";
import productsData from "./data/TopDealsProducts.json";
import TopdealsLeftAd from "./components/TopdealsLeftAd";
import ThirdADsection from "./components/ThirdADsection";

import ADimages from "./data/adProducts.json";
import ProductADimages from "./data/NewAdProducts.json";
import BestDeals from "./components/BestDeals";
import BestProducts from "./data/BestDealsProducts.json";
import BestDealsSection from "./components/BestDealsSection";
import Simpleoffer from "./components/Simpleoffer";
import FeatureBrands from "./components/FeatureBrands";

import BrandsAD from "./data/Brands.json";
import FadshionTopDeals from "./components/FadshionTopDeals";
import NewFashions from "./data/NewFashion.json";
import HomeADs from "./data/HomeAD.json";
import FashionTrend from "./components/FashionTrend";
import ShopYourFashion from "./components/ShopYourFashion";

import SmallAD from "./data/SmallAD.json";
import essential from "./data/Essential.json";
import PHeader from "./ProductPageComponents/PHeader";
import ProductPageNav from "./ProductPageComponents/ProductPageNav";
import Sidebar from "./ProductPageComponents/Sidebar";
import MainProductPage from './ProductPageComponents/MainProductPage'
import ProductShowingAside from "./ProductPageComponents/ProductShowingAside";
import HoverHeadings from "./ProductPageComponents/HoverHeadings";

import LandingPage from "./components/LandingPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


       
 


function App() {
  

  return (
    <>

         <Router>
       
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<MainProductPage />} />
        </Routes>

        <Footer />
      </Router>

    </> 
  );
} 

export default App;
    
// object problems
// create new object with existing object

//  airport code 
//   array sorting 
//    objects
//    musics  
    
// leet code hackerrank w3 school 
