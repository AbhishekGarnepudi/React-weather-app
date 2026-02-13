import React from "react";
import "./WeatherCard.css";
import WeatherDetails from "../weather-details/WeatherDetails";

// This component receives weather data as a prop
const WeatherCard = ({ data }) => {
  return (
    <>
      {/* Weather condition icon (sun, cloud, rain, etc.) */}
      <img 
        src={data.icon} 
        alt="weather icon" 
        className="weather-icon" 
      />

      {/* Display temperature */}
      <p className="temperature">
        {data.temperature}°C
      </p>

      {/* Display city/location name */}
      <p className="location">
        {data.location}
      </p>

      {/* Pass humidity and wind speed to WeatherDetails component */}
      <WeatherDetails 
        humidity={data.humidity} 
        wind={data.windSpeed} 
      />
    </>
  );
};

export default WeatherCard;
