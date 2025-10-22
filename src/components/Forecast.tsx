import "../css/Forecast.css"
import type { ForecastResponse } from "../api"

interface ForecastProps {
    data: ForecastResponse
}

function Forecast({ data }: ForecastProps) {
    if (!data) return null

    return (
        <div className="forecast">

            {data.forecast.forecastday.map((day, i) => (
                <div key={i} className="forecast-card">
                    <p>{day.date}</p>
                    <p>{day.day.maxtemp_c}°C</p>
                    <p>{day.day.condition.text}</p>
                    <p><img src={day.day.condition.icon} alt="weather-icon" /></p>
                </div>
            ))}
        </div>
    )
}

export default Forecast