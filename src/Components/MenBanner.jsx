
import React from "react";
import banner from "../assets/banner 1.png";

function MenBanner() {
  return (
    <section className="w-full">
      <img
        src={banner}
        alt="Men Fashion Banner"
        className="w-full h-auto object-cover block"
      />
    </section>
  );
}

export default MenBanner;
