import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ndviData = [
  { day: "Mon", value: 0.72 },
  { day: "Tue", value: 0.74 },
  { day: "Wed", value: 0.70 },
  { day: "Thu", value: 0.78 },
  { day: "Fri", value: 0.80 },
];

const CropMonitor = () => {
  const [crop, setCrop] = useState("Rice");

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-2xl font-semibold text-black dark:text-white mb-6">
        🌾 Crop Monitoring
      </h2>

      {/* Crop Selection */}
      <div className="mb-6">
        <label className="text-black dark:text-white mr-3 font-medium">
          Select Crop:
        </label>
        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          className="p-2 rounded border"
        >
          <option>Rice</option>
          <option>Wheat</option>
          <option>Maize</option>
        </select>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Crop Type</p>
          <h3 className="font-bold text-lg">{crop}</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Disease Status</p>
          <h3 className="font-bold text-lg text-green-600">Normal</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Health Index (NDVI)</p>
          <h3 className="font-bold text-lg">0.80</h3>
        </div>
      </div>

      {/* NDVI Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow mb-8">
        <h3 className="font-semibold text-black dark:text-white mb-4">
          NDVI Trend
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={ndviData}>
            <XAxis dataKey="day" />
            <YAxis domain={[0.6, 0.9]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Crop Image */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
        <h3 className="font-semibold text-black dark:text-white mb-4">
          Crop Image Preview
        </h3>
        <div className="h-48 flex items-center justify-center text-gray-400 border rounded">
          Image Preview Area
        </div>
      </div>
    </div>
  );
};

export default CropMonitor;
