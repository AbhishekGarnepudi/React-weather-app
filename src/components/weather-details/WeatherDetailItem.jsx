import React from "react";

// Displays one weather detail
const WeatherDetailItem = ({ icon, value, label }) => {
  return (
    // Detail container
    <div className="col">

      {/* Detail icon */}
      <img src={icon} alt="weather detail icon" />

      <div>
        {/* Detail value */}
        <p>{value}</p>

        {/* Detail label */}
        <span>{label}</span>
      </div>

    </div>
  );
};

export default WeatherDetailItem;
