import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
 
import "../ShedulePage/Shedule.css"

function Shedule() {
  const [match, setMatch] = useState([
    {
      date: "Tuesday Apr 7",
      année: 2026,
      heur: "6:00 PM CDT",
      stade: "Capital One Arena Washington, DC",
      Tv: "Chicago Sports Network",
      Radio: "104.3 The Score",
    },
    {
      date: "Tuesday Apr 9",
      année: 2026,
      heur: "6:00 PM CDT",
      stade: "Capital One Arena Washington, DC",
      Tv: "Chicago Sports Network",
      Radio: "104.3 The Score",
    },
    {
      date: "Friday Apr 9",
      année: 2026,
      heur: "7:00 PM CDT",
      stade: "Capital One Arena Washington, DC",
      Tv: "Chicago Sports Network",
      Radio: "104.3 The Score / S: 1200 AM",
    },
    {
      date: "Wednesday Mar 19",
      heur: "7:00 PM CDT",
      année: 2025,
      Result: "L",
      Score: "121-127",
    },
    {
      date: "Thursday Mar 13",
      heur: "7:00 PM CDT",
      année: 2025,
      Result: "W",
      Score: "110 - 116",
    },
    {
      date: "Monday Mar 18",
      heur: "7:00 PM CDT",
      année: 2025,
      Result: "W",
      Score: "107 - 110",
    },
    {
      date: "Friday Apr 19",
      heur: "6:00 PM CDT",
      année: 2024,
      Result: "L",
      Score: "91 - 112",
    },
     {
      date: "Monday Feb 12",
      heur: "6:30 PM CDT",
      année: 2024,
      Result: "W",
      Score: "136 - 162",
    }
  ]);
  const [selectedYear, setSelectedYear] = useState("all");
  // Filtrage
  const filteredDatas =
    selectedYear === "all"
      ? match
      : match.filter((d) => d.année === selectedYear);


  
 


  return (
    <div className="programme">
      <h2>Match Schedule</h2>
      <select name="choix" id="choix" value={selectedYear}onChange={(e) => setSelectedYear(Number(e.target.value))}>
        <option value="all">all</option>
        <option value="2025">2026</option>
        <option value="2026" > 2025 </option>
        <option value="2024">2024</option>
      </select>
       
      {filteredDatas.map((td, index) => (
        <div key={index}>
          <p className="cartes-shedule">
            Date et heur : {td.date} - {td.heur} <br /> stade : {td.stade || "-"} <br />canal Tv :{td.Tv || "-"} <br /> Radio {td.Radio || "-"} <br />  Result:<span  style={{ backgroundColor: td.Result
      ? td.Result === "L"
        ? "red"
        : "green"
      : "transparent"}}> {td.Result || "-"} -{" "}- {td.Score || "-"} </span>
            
           
         
          
          </p>
          <div className="button-shedule">
           <Button >Buy Tickets</Button>
          <Button  >Watch</Button>
          </div>
          
       
        </div>
      ))}
    </div>
  );
}

export default Shedule;
