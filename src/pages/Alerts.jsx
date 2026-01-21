const alertsData = [
  {
    id: 1,
    title: "Pest Attack Detected",
    severity: "High",
    status: "Active",
  },
  {
    id: 2,
    title: "Low Soil Moisture",
    severity: "Medium",
    status: "Active",
  },
  {
    id: 3,
    title: "Heavy Rain Expected",
    severity: "Low",
    status: "Resolved",
  },
];

const getSeverityColor = (severity) => {
  if (severity === "High") return "text-red-600";
  if (severity === "Medium") return "text-yellow-600";
  return "text-green-600";
};

const getStatusBadge = (status) => {
  return status === "Active"
    ? "bg-red-100 text-red-700"
    : "bg-green-100 text-green-700";
};

const Alerts = () => {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-2xl font-semibold text-black dark:text-white mb-6">
        🚨 Alerts & Notifications
      </h2>

      <div className="space-y-4">
        {alertsData.map((alert) => (
          <div
            key={alert.id}
            className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-black dark:text-white">
                {alert.title}
              </h3>
              <p className={`font-medium ${getSeverityColor(alert.severity)}`}>
                Severity: {alert.severity}
              </p>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(
                alert.status
              )}`}
            >
              {alert.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alerts;
