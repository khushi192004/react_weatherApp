import './App.css';
import { Search, MapPin, Wind } from 'react-feather';

import { useState } from 'react';
import dateFormat from 'dateformat';

const apiKey= 'f5b05d911d1f24e034ba4722ab8a9d2d';

function App() {

  const [city, setCity]=useState("");
  const [weather, setWeather]=useState({});

  const getWeather = async (city)=>{
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();
      setWeather(data); // ✅ save result to state
    } catch (err) {
      console.error("Error fetching weather:", err);
      setWeather(null);
    }  
    }
    
  const renderDate=()=>{
    let now= new Date();
    return dateFormat(now, "dddd, mmmm dS, h:MM TT")
  }
 return(
  <div className="app">
     <h1>Weather App</h1>
     <div className="input-wrapper">
      <input type="text" value={city} onChange={(e)=> setCity(e.target.value)} placeholder='Enter city name'/>
      <button onClick={()=>getWeather(city)}>
        <Search></Search>
      </button >
     </div>

     {weather && weather.weather &&
     <div className="content">
       <div className="location d-flex">
        <MapPin></MapPin>
        <h2>{weather.name} <span>{weather.sys.country}</span></h2>
       </div>
       <p className="datetext">{renderDate()}</p>

       <div className="weatherdesc d-flex flex-c">
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" />
        <h3>{weather.weather[0].description}</h3>
       </div>

       <div className="tempstats d-flex flex-c">
        <h1>{weather.main.temp} <span>&deg;C</span></h1>
        <h3>Feels like {weather.main.feels_like} <span>&deg;C</span></h3>
       </div>

        <div className="windstats d-flex">
          <Wind></Wind>
          <h3>Wind is {weather.wind.speed} Knots in {weather.wind.deg }&deg;</h3>
        </div>
       
     </div>
}
      {!weather.weather &&
     <div className="content">
      <h4>No Data Found !</h4>
     </div>
}

  </div>
 )
}

export default App;
