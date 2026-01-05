import React, { useEffect, useState } from "react";

function Weather(){


   // Declaring variables and functions , that is initializied as empty string.
   const[city,setCity]=useState("");

   const[search,setSearch]=useState("");

   const[temp,setTemp]=useState("");


   useEffect(() => {

       if(!search) return;
      
      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}`)
      .then(res => res.json())
      .then(loc  => {

          const{latitude,longitude}=loc.results[0];
          return fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
 
          );
      })
       .then(res => res.json())
       .then(data => setTemp(data.current_weather.temperature));
    
   },[search]);
    return(
        <div className="container mt-4">
            <h2 className="text-center text-info">Temperature</h2>
        <input className="form-control" type="text" placeholder="Enter City"
        onChange={e => setCity(e.target.value)}
    
        />
        <button className="btn btn-primary mt-5" onClick={() => setSearch(city)}>Get Weather</button>
        
        {temp && <p>Temperature:{temp} Celsious</p>}
         

        </div>
    );
}

export default Weather;