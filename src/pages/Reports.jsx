import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Weekly report data
const weeklyData = [
  { week: "Week 1", health: 75 },
  { week: "Week 2", health: 80 },
  { week: "Week 3", health: 85 },
  { week: "Week 4", health: 90 },
];

// Health distribution data
const healthData = [
  { name: "Healthy", value: 70 },
  { name: "Warning", value: 20 },
  { name: "Critical", value: 10 },
];

const COLORS = ["#22c55e", "#facc15", "#ef4444"];

const Reports = () => {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-2xl font-semibold text-black dark:text-white mb-6">
        📑 Reports & Analytics
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Total Crops Monitored</p>
          <h3 className="text-xl font-bold">120</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Healthy Zones</p>
          <h3 className="text-xl font-bold text-green-600">84</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">Active Issues</p>
          <h3 className="text-xl font-bold text-red-600">6</h3>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="font-semibold mb-4 text-black dark:text-white">
            Weekly Crop Health Report
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="health" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="font-semibold mb-4 text-black dark:text-white">
            Crop Health Distribution
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={healthData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                {healthData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Download Button */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow text-center">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Download detailed farm performance report
        </p>
        <button className="px-6 py-2 bg-green-600 text-white rounded">
          Download Report (PDF)
        </button>
      </div>
    </div>
  );
};

export default Reports;
