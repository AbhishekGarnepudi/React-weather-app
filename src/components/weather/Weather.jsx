import React, { useEffect, useState } from "react";
import "./Weather.css";
//import child components
import SearchBar from "../search-bar/SearchBar";
import WeatherCard from "../weather-card/WeatherCard";

//import weather condition icons
import clear_icon from "../../assets/clear.png";
import cloud_icon from "../../assets/cloud.png";
import drizzle_icon from "../../assets/drizzle.png";
import rain_icon from "../../assets/rain.png";
import snow_icon from "../../assets/snow.png";
//state to store the fetched data
const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
//maps the openWeather icon codes to the local icons
  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };
//function to fetch weather data from the API
  const search = async (city) => {
    if (!city) return;//no city provided stops execution
//API Key
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);//to fetch the API Key.
      const data = await response.json();

      const icon = allIcons[data.weather[0].icon] || clear_icon;
//stores data in the state
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: (data.wind.speed * 3.6).toFixed(1),
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);//handles errors if API fails
    }
  };
//run once when component mounts
  useEffect(() => {
    search("London");
  }, []);

  return (
    <div className="weather">
      <SearchBar onSearch={search} />
      {weatherData && <WeatherCard data={weatherData} />}
    </div>
  );
};

export default Weather;
