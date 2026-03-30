import React, { useState, useEffect } from 'react'
import ball from "../../assets/basket_ball_ballon-removebg-preview.png"
import "./LoadingPage.css"
import LandingPage from '../LandingPage/LandingPage'
import HeroSection from '../LandingPage/HeroSection/HeroSection'

function LoadingPage() {
  const [count, setCount] = useState(0)
  const [loadingDone, setLoadingDone] = useState(false) // pour savoir si le loading est fini

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setLoadingDone(true) // loading terminé
          return 100
        }
        return prev + 1
      })
    }, 30) // vitesse de la barre

    return () => clearInterval(interval)
  }, [])

  // si le loading est fini, on montre le vrai site
  if (loadingDone) {
    return <LandingPage/>
  }

  // sinon on montre le loader
  return (
    <div className="container">
      <img src={ball} alt="ball" className='bouncing' />
      <div className='progress'>
        <div className='bar' style={{ width: `${count}%` }}></div>
      </div>
    </div>
  )
}
export default LoadingPage