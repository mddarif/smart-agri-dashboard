import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import CropMonitor from "./pages/CropMonitor";
import Weather from "./pages/Weather";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import FarmMap from "./pages/FarmMap";

import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";


function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/crop" element={<CropMonitor />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/map" element={<FarmMap />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
