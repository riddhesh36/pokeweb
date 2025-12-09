import React from 'react';
import { useState } from 'react';
import '../App.css';


export default function Card({title, year, poster, plot}){

  const [display, setDisplay] = useState(false);

  const handlePlot = () =>{
    setDisplay(prev => !prev);
  }

  return(
    
    <div className='card'>
      <div className='imgBox'>
        <img src={poster} alt={title} style={{width:'200px'}} />
      </div>
      <div className="descriptionBox">
        <h3>{title}</h3>
        <p>{year}</p>
        <button onClick={handlePlot}>View Plot</button>
        <p className={display ? 'display':'d-none'}>{plot}</p>
        
      </div>
    </div>
  )






}