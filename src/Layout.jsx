import React from "react";
import Navber from "./Component/Navber";
import Hero from "./Component/Hero";
import Shop from "./Component/Shop";
import Trending from "./Component/Trending";
import TopMusic from "./Component/TopMusic";
import About from "./Component/About";
import Plan from "./Component/Plan";
import HouWorks from "./Component/HowWorks";
import Footer from "./Component/Footer";

export default function Layout() {
  return (
    <div>
      <div className="sticky top-0 right-0 left-0 bg-white bg-opacity-40 z-50">
        <Navber />
      </div>
      <Hero />
      <Shop/>
      <Trending/>
      <TopMusic/>
      <About/>
      <Plan/>
      <HouWorks/>
      <Footer/>
    </div>
  );
}
