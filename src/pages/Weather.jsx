import { useState } from "react";

const weatherData = {
  Bengaluru: {
    temp: 32,
    humidity: 65,
    wind: 12,
    condition: "Sunny",
  },
  Delhi: {
    temp: 38,
    humidity: 40,
    wind: 18,
    condition: "Hot",
  },
  Mumbai: {
    temp: 30,
    humidity: 75,
    wind: 15,
    condition: "Cloudy",
  },
  Hyderabad: {
    temp: 35,
    humidity: 50,
    wind: 14,
    condition: "Clear",
  },
};

const Weather = () => {
  const [city, setCity] = useState("Bengaluru");

  const data = weatherData[city];

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-2xl font-semibold text-black dark:text-white mb-6">
        🌦 Weather Monitoring
      </h2>

      {/* City Selection */}
      <div className="mb-6">
        <label className="mr-3 font-medium text-black dark:text-white">
          Select City:
        </label>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-2 rounded border"
        >
          <option>Bengaluru</option>
          <option>Delhi</option>
          <option>Mumbai</option>
          <option>Hyderabad</option>
        </select>
      </div>

      {/* Weather Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Temperature</p>
          <h3 className="text-xl font-bold">{data.temp}°C</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Humidity</p>
          <h3 className="text-xl font-bold">{data.humidity}%</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Wind Speed</p>
          <h3 className="text-xl font-bold">{data.wind} km/h</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Condition</p>
          <h3 className="text-xl font-bold">{data.condition}</h3>
        </div>
      </div>
    </div>
  );
};

export default Weather;
