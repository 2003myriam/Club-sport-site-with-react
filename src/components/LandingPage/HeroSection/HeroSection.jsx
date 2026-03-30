import React, { useState } from 'react'
import "./HeroSection.css"
import herossectionbg from "../../../assets/herosectionbg.png"
import Typewriter from 'typewriter-effect';

function HeroSection() {
  return (
<div className='heroSection'>
 <div className="hero">
      <div className="hero-title">
        <Typewriter
          options={{
            loop: true,
          }}
          onInit={(typewriter) => {
            typewriter
              .typeString('Unleash the Power of the Bull ')
              .pauseFor(1500)
              .deleteAll()
              .start();
          }}
        />
      </div>

     
      <p className="hero-description">
        A legacy of basketball, built on dominance and passion.
      </p>

    
      <div className="hero-buttons">
        <button className="btn">
          <span className="box1">Explore the Team</span>
        </button>

        <button className="btn">
          <span className="box1">Watch Highlights</span>
        </button>
      </div>
       

    </div>
</div>
  );
}
  

export default HeroSection
