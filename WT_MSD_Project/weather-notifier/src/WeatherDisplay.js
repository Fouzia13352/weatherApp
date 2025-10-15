import React, { useContext } from "react";
import { WeatherContext } from "./WeatherContext";

function WeatherDisplay() {
  const weather = useContext(WeatherContext);

  if (!weather) return <p>Loading weather data...</p>;

  return (
    <div>
      <h2>City: {weather.city}</h2>
      <h3>Temperature: {weather.temperature}</h3>
    </div>
  );
}

export default WeatherDisplay;
