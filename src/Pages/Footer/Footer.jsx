import React from 'react'
import "./Footer.css"
 function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Customer Service */}
        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        {/* Tickets */}
        <div className="footer-section">
          <h3>Tickets</h3>
          <ul>
            <li><a href="#">Schedule</a></li>
            <li><a href="#">Buy Tickets</a></li>
            <li><a href="#">Upcoming Games</a></li>
          </ul>
        </div>

        {/* Team */}
        <div className="footer-section">
          <h3>Team</h3>
          <ul>
            <li><a href="#">Roster</a></li>
            <li><a href="#">Stats</a></li>
            <li><a href="#">   Star Players </a></li>
          </ul>
        </div>
        
        

      </div>
    </footer>
  )
}

export default Footer
