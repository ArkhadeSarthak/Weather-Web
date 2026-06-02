import React from "react";
import "./../Style/Page1.css";
import { useNavigate } from "react-router-dom";

function Page1() {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/home");
  };

  return (
    <div className="hero-container">
      <div className="sun"></div>

      <div className="hero-content">
        <h1 className="hero-title">Never get caught in the rain again</h1>
        <p className="hero-text">
          Stay ahead of the weather with our accurate forecasts
        </p>
        <button className="btn btn-lg hero-btn" onClick={goHome}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Page1;
