import "../css/WeatherCard.css"
import type { CurrentResponse } from "../api.tsx"

interface WeatherCardProps {
    data: CurrentResponse
}

function WeatherCard({ data }: WeatherCardProps) {

    return (
        <div className="weather-card">
            <div className="weather-card-top">
                <p>{data.location.country}</p>
                <p>{data.location.localtime}</p>
            </div>

            <div className="weather-card-bottom">
                <div className="weather-card-bottom-inner">
                    <p>{data.current.temp_c}°C</p>
                    <p>{data.current.condition.text}</p>
                    <img src={data.current.condition.icon} alt="weather-icon" />
                </div>

                <hr className="weather-card-hr"/>

                <div className="weather-card-bottom-inner">
                    <div>Feels like:<p>{data.current.feelslike_c}°C</p></div>
                    <div>Humidity:<p>{data.current.humidity}%</p></div>
                    <div>Wind speed:<p>{data.current.wind_kph}km/h</p></div>
                    <div>Cloud:<p>{data.current.cloud}%</p></div>
                </div>

            </div>
        </div>
    )
}

export default WeatherCard