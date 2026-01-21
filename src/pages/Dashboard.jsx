import InfoCard from "../components/InfoCard";

import cropImg from "../assets/crop.png";
import weatherImg from "../assets/weather.png";
import alertImg from "../assets/alert.png";
import farmImg from "../assets/farm.png";

const Dashboard = () => {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-2xl font-semibold text-black dark:text-white mb-6">
        🌱 Farm Overview Dashboard
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <InfoCard
          title="Crop Health"
          value="Healthy"
          image={cropImg}
          color="text-green-600"
        />

        <InfoCard
          title="Weather"
          value="32°C Sunny"
          image={weatherImg}
          color="text-blue-600"
        />

        <InfoCard
          title="Active Alerts"
          value="2 Warnings"
          image={alertImg}
          color="text-red-600"
        />

        <InfoCard
          title="Farm Status"
          value="Operational"
          image={farmImg}
          color="text-green-700"
        />
      </div>

      {/* Status Section */}
      <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
          Overall Farm Condition
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          All monitored zones are functioning normally. No critical issues detected.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
