import React from "react";
import { Cloud, Droplet, Wind } from "react-bootstrap-icons";

const WeatherSummary = ({ city, temp, descr, weatherCardCLS, data }) => {
  return (
    <div className={weatherCardCLS}>
      <div className="d-flex justify-content-between align-items-center">
        <div className="temp">
          <h1>{temp}°C</h1>
          <p style={{ textTransform: "capitalize" }}>{descr}</p>
          <h4>{city}, India</h4>
        </div>

        <div className="weather-icon-section">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1163/1163624.png"
            alt="weather"
            width="120"
            height="120"
          />
        </div>
      </div>

      {data && (
        <div className="weather-details mt-4 pt-3 border-top border-opacity-50">
          <div className="details-grid">
            <div className="detail-item">
              <div className="detail-icon">
                <Droplet size={20} />
              </div>
              <div className="detail-info">
                <p className="detail-label">Humidity</p>
                <p className="detail-value">{data.main.humidity}%</p>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">
                <Wind size={20} />
              </div>
              <div className="detail-info">
                <p className="detail-label">Wind Speed</p>
                <p className="detail-value">{data.wind.speed} m/s</p>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">
                <Cloud size={20} />
              </div>
              <div className="detail-info">
                <p className="detail-label">Cloudiness</p>
                <p className="detail-value">{data.clouds.all}%</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherSummary;
