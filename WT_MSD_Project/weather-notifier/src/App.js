import React, { useState, useEffect } from "react";
import { WeatherContext } from "./WeatherContext";
import WeatherDisplay from "./WeatherDisplay";

function App() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const dummyData = {
        city: "Hyderabad",
        temperature: "29°C",
      };
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setWeather(dummyData);
      console.log("Weather data fetched successfully");
    };

    fetchWeather();
  }, []);

  return (
    <WeatherContext.Provider value={weather}>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>🌦️ Weather Notifier App</h1>
        <WeatherDisplay />
      </div>
    </WeatherContext.Provider>
  );
}

export default App;
