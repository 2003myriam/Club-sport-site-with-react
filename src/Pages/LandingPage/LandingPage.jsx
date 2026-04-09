import React from 'react'
import HeroSection from './HeroSection/HeroSection'
import NavBar from './NavBarPage/NavBar'
import Shedule from '../ShedulePage/Shedule'
import ShopPage from '../Shop/ShopPage'
import Footer from '../Footer/Footer'
 
 

function LandingPage() {
  return (
    <div>
      <NavBar/>
      <HeroSection/> 
       <Shedule/>
      <ShopPage/>
      <Footer/>
    </div>
  )
}

export default LandingPage
