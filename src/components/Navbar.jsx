import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="flex justify-between items-center p-4 bg-green-700 dark:bg-gray-900 text-white">
      <h1 className="font-semibold">Smart Agriculture Dashboard</h1>

      <button
        onClick={toggleTheme}
        className="px-4 py-1 rounded bg-white text-black"
      >
        {darkMode ? "Light" : "Dark"}
      </button>
    </div>
  );
};

export default Navbar;
