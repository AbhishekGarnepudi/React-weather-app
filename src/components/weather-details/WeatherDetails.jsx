import React from "react";
import "./WeatherDetails.css";

// Import icons for humidity and wind
import humidity_icon from "../../assets/humidity.png";
import wind_icon from "../../assets/wind.png";

// Import reusable component for displaying a single weather detail
import WeatherDetailItem from "./WeatherDetailItem";

// This component receives humidity and wind as props
const WeatherDetails = ({ humidity, wind }) => {
  return (
    // Main container for weather details section
    <div className="weather-data">

      {/* Display humidity information */}
      <WeatherDetailItem
        icon={humidity_icon}
        value={`${humidity}%`}
        label="Humidity"
      />

      {/* Display wind speed information */}
      <WeatherDetailItem
        icon={wind_icon}
        value={`${wind} km/h`}
        label="Wind Speed"
      />

    </div>
  );
};

export default WeatherDetails;
