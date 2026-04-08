import React from 'react'
import HeroSection from './HeroSection/HeroSection'
import NavBar from './NavBarPage/NavBar'
import PositionPlayer from './PositionPlayer/PositionPlayer'
import Shedule from '../ShedulePage/Shedule'
 

function LandingPage() {
  return (
    <div>
      <NavBar/>
      <HeroSection/> 
      {/* <PositionPlayer/> */}
      <Shedule/>
    </div>
  )
}

export default LandingPage
