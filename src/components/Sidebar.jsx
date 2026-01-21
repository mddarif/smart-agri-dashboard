import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-200 dark:bg-gray-800 text-black dark:text-white p-4">
      <ul className="space-y-4">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/crop">Crop Monitoring</Link></li>
        <li><Link to="/weather">Weather</Link></li>
        <li><Link to="/alerts">Alerts</Link></li>
        <li><Link to="/map">Farm Map</Link></li>
        <li><Link to="/reports">Reports</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
