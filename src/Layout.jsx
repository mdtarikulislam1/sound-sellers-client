import React from "react";
import Navber from "./Component/Navber";
import Hero from "./Component/Hero";
import Shop from "./Component/Shop";
import Trending from "./Component/Trending";

export default function Layout() {
  return (
    <div>
      <div className="sticky top-0 right-0 left-0 bg-white bg-opacity-40 z-50">
        <Navber />
      </div>
      <Hero />
      <Shop/>
      <Trending/>
    </div>
  );
}
