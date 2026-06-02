import React from "react";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ divClass, isDarkMode }) => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/home");
  };

  function goStart() {
    navigate("/");
  }

  const sidebarClass = isDarkMode ? "sidebar-dark" : "sidebar-light";

  return (
    <div className={`${divClass} ${sidebarClass}`}>
      <h4 className="sidebar-title">WeatherApp</h4>
      <ul className="nav flex-column mt-4">
        <li className="nav-item sidebar-item" onClick={goHome}>
          Dashboard
        </li>
        <li className="nav-item sidebar-item">Forecast</li>
        <li className="nav-item sidebar-item">Settings</li>
        <li className="nav-item sidebar-item" onClick={goStart}>
          Go To Start Page
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
