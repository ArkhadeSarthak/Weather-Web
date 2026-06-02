import React from "react";
import Sidebar from "./../components/Sidebar";
import WeatherSummary from "./../components/WeatherSummary";
import WeeklyForecast from "../components/WeaklyForecast";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorAlert from "../components/ErrorAlert";
import "./../Style/Home.css";
import { useState, useEffect } from "react";

const Home = () => {
  let [isTrue, setIsTrue] = useState(true);
  let [cls, setCLS] = useState("fa-solid fa-angles-right text-light");
  let [divClass, setDivClass] = useState("sidebar d-none flex-column p-3");
  let [marginLeft, setMarginLeft] = useState("0px");
  function CloseOpen() {
    if (isTrue) {
      setIsTrue(false);
      setCLS("fa-solid fa-xmark text-light");
      setDivClass("sidebar d-flex flex-column p-3");
      setMarginLeft("200px");
    } else {
      setIsTrue(true);
      setCLS("fa-solid fa-angles-right text-light");
      setDivClass("sidebar d-none flex-column p-3");
      setMarginLeft("0px");
    }
  }

  // Weather API
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "50de0e19242c725e60796c48d603d978";

  const getWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          setError("City not found. Please check the spelling and try again.");
        } else if (response.status === 401) {
          setError("API key error. Please contact the administrator.");
        } else {
          setError(data.message || "Failed to fetch weather data. Please try again.");
        }
        setWeather(null);
      } else {
        setWeather(data);
        saveToHistory(data.name, data.main.temp);
        setError(null);
      }
    } catch (error) {
      console.error("Weather fetch error:", error);
      setError(
        error.message === "Failed to fetch"
          ? "Network error. Please check your internet connection."
          : "Unable to fetch weather data. Please try again."
      );
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Live city Detect
  const [coords, setCoords] = useState(null);
  const [geoError, setGeoError] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoError(true);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
        setGeoError(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setGeoError(true);
      },
    );
  }, []);

  useEffect(() => {
    if (coords) {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${API_KEY}&units=metric`,
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.cod === 200) {
            setWeather(data);
            saveToHistory(data.name, data.main.temp);
          }
        })
        .catch((error) => {
          console.error("Geolocation weather fetch error:", error);
        });
    }
  }, [coords]);

  // Searched History
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const storedHistory =
      JSON.parse(localStorage.getItem("weatherHistory")) || [];
    setHistory(storedHistory);
  }, []);

  const saveToHistory = (cityName, temperature) => {
    const newEntry = {
      date: new Date().toLocaleDateString(),
      city: cityName,
      temp: Math.round(temperature),
    };

    const updatedHistory = [newEntry, ...history].slice(0, 7);

    setHistory(updatedHistory);
    localStorage.setItem("weatherHistory", JSON.stringify(updatedHistory));
  };

  // Theme
  const [themeIconCls, setThemeIconCls] = useState("fa-solid fa-moon");
  const [isTrueForTheme, setIsTrueForTheme] = useState(true);
  const [clsForTheme, setclsForTheme] = useState("home-layout d-flex");
  const [WeaklyForecastCardCLS, setWeaklyForecastCardCLS] = useState(
    "card shadow p-4 mt-4",
  );
  const [weatherCardCLS, setweatherCardCLS] = useState(
    "weather-summary card shadow p-4",
  );
  const [SeachCityCLS, setSeachCityCLS] = useState("SearchCity");

  function changeTheme() {
    if (isTrueForTheme) {
      setThemeIconCls("fa-solid fa-sun");
      setIsTrueForTheme(false);
      setclsForTheme("home-layout d-flex dark");
      setWeaklyForecastCardCLS("cardBlack shadow p-4 mt-4");
      setweatherCardCLS("weather-summary cardBlack shadow p-4");
      setSeachCityCLS("SearchCityBlack");
    } else {
      setThemeIconCls("fa-solid fa-moon");
      setIsTrueForTheme(true);
      setclsForTheme("home-layout d-flex light");
      setWeaklyForecastCardCLS("card shadow p-4 mt-4");
      setweatherCardCLS("weather-summary card shadow p-4");
      setSeachCityCLS("SearchCity");
    }
  }

  return (
    <div
      className={clsForTheme}
      style={{
        backgroundImage: isTrueForTheme
          ? "url('Home bg1.jpg')"
          : "url('Home bg2.jpg')",
      }}
    >
      <Sidebar divClass={divClass} isDarkMode={!isTrueForTheme} />

      <div className="main-content p-4 flex-grow-1">
        <div className="header-controls d-flex justify-content-between align-items-start">
          <button
            className="sidebar-toggle"
            style={{
              marginLeft,
              transition: "margin-left 0.3s ease",
            }}
            onClick={CloseOpen}
            aria-label="Toggle sidebar"
          >
            <i className={cls}></i>
          </button>
          <h2 className="page-title">Weather Dashboard</h2>
          <div className="header-actions d-flex align-items-center gap-3">
            <img
              className="flag"
              src="https://flagcdn.com/w40/in.png"
              alt="India Flag"
              width="40"
            />
            <button 
              className="theme-toggle" 
              onClick={changeTheme}
              aria-label="Toggle theme"
            >
              <i className={themeIconCls}></i>
            </button>
          </div>
        </div>

        <form onSubmit={getWeather} className="search-form">
          <div className={SeachCityCLS}>
            <input
              type="text"
              placeholder="Search for a city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? "..." : "Search"}
            </button>
          </div>
        </form>

        {error && (
          <ErrorAlert 
            message={error} 
            onClose={() => setError(null)}
          />
        )}

        {loading ? (
          <LoadingSpinner />
        ) : weather ? (
          <>
            <WeatherSummary
              city={weather.name}
              temp={Math.round(weather.main.temp)}
              descr={weather.weather[0].description}
              weatherCardCLS={weatherCardCLS}
              data={weather}
            />

            {history.length > 0 && (
              <WeeklyForecast
                arr={history}
                WeeklyForecastCard={WeaklyForecastCardCLS}
              />
            )}
          </>
        ) : (
          <div className="no-data-message">
            <p>Enter a city name to view weather information</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
