import React from "react";
import { Calendar } from "react-bootstrap-icons";

const WeeklyForecast = ({ arr, WeeklyForecastCard }) => {
  return (
    <div className={WeeklyForecastCard}>
      <div className="forecast-header">
        <Calendar size={24} />
        <h4 className="forecast-title">Search History</h4>
      </div>
      <div className="forecast-grid">
        {arr.length > 0 ? (
          arr.map((item, index) => (
            <div key={index} className="forecast-item">
              <div className="forecast-city">
                <strong>{item.city}</strong>
              </div>
              <div className="forecast-date">
                {item.date}
              </div>
              <div className="forecast-temp">
                {item.temp}°C
              </div>
            </div>
          ))
        ) : (
          <p className="no-history">No search history yet</p>
        )}
      </div>
    </div>
  );
};

export default WeeklyForecast;
