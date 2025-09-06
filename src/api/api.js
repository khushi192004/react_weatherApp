const apiKey= 'f5b05d911d1f24e034ba4722ab8a9d2d';

const getWeather = async (city)=>{
return await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
.then((res)=>res.json())
.then((json) => json)
    .catch((err) => {
      console.error("Error fetching weather:", err);
      return null;
    });
}

export default getWeather;
