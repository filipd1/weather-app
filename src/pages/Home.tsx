import React, { useState, useEffect } from 'react'
import '../css/Home.css'
import { getCurrentWeather, getForecastWeather, type CurrentResponse, type ForecastResponse } from '../api'
import WeatherCard from '../components/WeatherCard'
import Forecast from '../components/Forecast'
import Button from '../components/Button'
import UserInput from '../components/UserInput'
import { Link } from 'react-router'

function App() {
  const [searchQuery, setSearchQuery] = useState("")
  const [forecastDays, setForecastDays] = useState("5")
  const [dataCurrent, setDataCurrent] = useState<CurrentResponse | null>(null)
  const [dataForecast, setDataForecast] = useState<ForecastResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handleForecastChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForecastDays(e.target.value)
  }

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") 
      fetchCurrentWeather()
  }

  const fetchCurrentWeather = () => {
    if (!searchQuery.trim()) return

      getCurrentWeather(searchQuery)
      .then((res) => {
        setDataCurrent(res)
        setDataForecast(null)
        setError(null)
      })
      .catch((err) => setError(err.message))
  }

  const fetchForecastWeather = () => {
    if (!searchQuery.trim()) return

      getForecastWeather(searchQuery, forecastDays)
      .then((res) => {
        setDataForecast(res)
        setError(null)
      })
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    if (dataForecast) {
      console.log("Dane z API:", dataForecast);
    }
  }, [dataForecast]);

  return (
    <div className="container">
      <div className="container-header-wrapper">
        <h1 className="container-header">Weather App</h1>
        <img src="cloudy.png" alt="weather-icon" className="logo-img"/>
      </div>


      <div className="weather-form">
        {!setDataCurrent && <p className="weather-form-label">Type in your city</p>}
        <UserInput
          type="text"
          className="weather-search"
          placeholder="Search.."
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleSearch}
        />
        <Button style={{
            backgroundImage: "linear-gradient(to right, #4b6cb7 0%, #182848  51%, #4b6cb7  100%)",
            padding: ".5em 1em",
            marginTop: "2em",
            fontSize: "20px",
            backgroundSize: "200% auto",
          }}
          type="submit"
          onClick={fetchCurrentWeather}
        >
          Search
        </Button>
      </div>

      {error && <p>{error}</p>}

      {dataCurrent && 
        <>
          <h2 className="container-subheader"><span>{dataCurrent.location.name}'s</span> current weather</h2>
          <WeatherCard data={dataCurrent} />
          {!dataForecast && <div>
            <span>Forecast for </span>
            <UserInput
              className="forecast-input"
              type="number"
              max={14}
              min={2}
              value={forecastDays}
              onChange={handleForecastChange}
            />
            <span> days</span>

            <Button style={{
                backgroundImage: "linear-gradient(to right, #4b6cb7 0%, #182848  51%, #4b6cb7  100%)",
                padding: ".5em 1em",
                margin: "2em 0 0 1em",
                fontSize: "16px",
                backgroundSize: "200% auto",
              }}
              type="submit"
              onClick={fetchForecastWeather}
            >
              Show
            </Button>
          </div>}
          {dataForecast && <Forecast data={dataForecast} />}
          
        </>
      }
      
      <div className="nav-links">
        <Link to="/sport">Sport</Link>
      </div>
      
    </div>
  )
}

export default App