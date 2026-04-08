import React, { useState } from 'react'
import stadium from "../../../assets/stadium.png"
import "./PositionPlayer.css"

function PositionPlayer() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const players = [
  {
    id: 1,
    name: "Mac McClung",
    Age :27,
    number: 5,
    Weight:"185lbs",
    position: "point Guard",
    Years_Pro:3,
    Country:"USA",
    top: "40%",
    left: "55%",
    
  },
  {
    id: 2,
    name: "Guerschon Yabusele",
    number: 28,
    position: "Small Forward",
    Age :30,
    Weight:"265lbs",
    Years_Pro:3,
    Country:"france",
    top: "25%",
    left: "55%",
  },
  {
    id: 3,
    name: "Leonard Miller",
    number: 11,
    Age :22,
    Weight:"220lbs",
    Years_Pro:2,
    Country:"canada",
    position: "Power Forward",
    top: "33%",
    left: "70%",
  },
  {
    id: 4,
    name: "Collin Sexton",
    number: 2,
    Age :27,
    Weight:"190lbs",
    Years_Pro:7,
    Country:"USA",
    position: "Shooting guard",
    top: "40%",
    left: "68%",
  },
  {
    id: 5,
    name: "Lachlan Olbrich",
    number: 47,
    Age :22,
    Weight:"236lbs",
    Years_Pro: "R",
    Country:"Australia",
    position: "Center",
    top: "30%",
    left: "52%",
  },
];
  return (
    <div className="container">
      <h2 className='text-position'>Discover Our Team</h2>
      <div className="stadium">
        <img
          src={stadium}
          alt="stadium"
        />

        {players.map((player) => (
          <button
            key={player.id}
            className="player"
            style={{ top: player.top, left: player.left }}
            onClick={() => setSelectedPlayer(player)}
          >
            {player.number}
          </button>
        ))}
      </div>

      {selectedPlayer && (
        <div className="modal">
          <div className="card">
            <h2>{selectedPlayer.name}</h2>
            
            <p>Age :{selectedPlayer.Age}</p>
            <p>Numéro: {selectedPlayer.number}</p>
            <p>Weight: {selectedPlayer.Weight}</p>
            <p>Position: {selectedPlayer.position}</p>
            <p>Year Pro: {selectedPlayer.Years_Pro}</p>
            <p>Country :{selectedPlayer.Country}</p>

            <button onClick={() => setSelectedPlayer(null)}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PositionPlayer
