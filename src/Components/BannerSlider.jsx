import React from "react";
import banner from "../assets/banner 1.png";

function BannerSlider() {
  return (
    <div className="w-full">
      <img
        src={banner}
        alt="GenZ Banner"
        className="w-full"
      />
    </div>
  );
}

export default BannerSlider;