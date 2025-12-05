import React from "react";
import { images } from "../../../../../assets/website_images/images";
const HeroSection = () => {
  return (
    <section>
      <div>
        <div>
          <img src={images.heroUperGraphic} alt="" />
        </div>
      </div>
      <MainContainer></MainContainer>
    </section>
  );
};

export default HeroSection;
