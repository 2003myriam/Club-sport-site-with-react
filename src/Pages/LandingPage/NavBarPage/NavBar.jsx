import React from 'react'
import "./NavBar.css"
import logo from "../../../assets/logo.png"

function NavBar() {
  return (
     <>
     <div className='navbar'>
      <ul>
        <img src={logo} alt="" />
        <li>Home</li>
        <li>Team</li>
        <li>Schedule</li>
        <li>Shop</li>
        <button>
        <span className="box">Get Tickets</span>
        </button>
      </ul>
      
     </div>
     </>
  )
}

export default NavBar
