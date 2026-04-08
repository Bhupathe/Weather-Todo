import React from 'react';
import { Sun, Wind, Sunrise, Sunset, CloudRain } from 'lucide-react';
import { format } from 'date-fns';
import { getWeatherDetails } from '../utils/weather';

export function WeatherSection({ selectedDate, weatherData, isLoading }) {
    if (isLoading) {
        return (
            <div className="weather-section flex-center">
                <p className="text-gray">Loading weather...</p>
            </div>
        );
    }

    if (!weatherData || !weatherData.daily) {
        //console.log("Runs fine");
        return (
            <div className="weather-section flex-center">
                <p className="text-gray">Weather data unavailable</p>
            </div>
        );
    }

    const { daily } = weatherData;
    const dateString = format(selectedDate, 'yyyy-MM-dd');
    const dayIndex = daily.time.indexOf(dateString);

    if (dayIndex === -1) {
        return (
            <div className="weather-section flex-center">
                <p className="text-gray">No forecast data for this date.</p>
            </div>
        );
    }

    // Extract day specifics
    const tempMax = Math.round(daily.temperature_2m_max[dayIndex]);
    const pCode = daily.weather_code[dayIndex];
    const windSpeed = Math.round(daily.wind_speed_10m_max[dayIndex]);
    const sunriseStr = daily.sunrise[dayIndex];
    const sunsetStr = daily.sunset[dayIndex];

    const sunriseTime = format(new Date(sunriseStr), 'hh:mm a');
    const sunsetTime = format(new Date(sunsetStr), 'hh:mm a');

    const { desc, icon: WeatherIcon } = getWeatherDetails(pCode);

    return (
        <div className="weather-section">
            <div className="section-header">
                <h2>Weather Overview</h2>
            </div>

            <div className="weather-main">
                <div className="weather-icon-large">
                    <WeatherIcon size={64} className="text-primary" />
                </div>
                <div className="weather-temp-large">
                    <span className="temp-value">{tempMax}&deg;</span>
                    <span className="weather-desc">{desc}</span>
                </div>
            </div>

            <div className="weather-grid">
                <div className="weather-stat">
                    <Wind size={20} />
                    <div className="stat-info">
                        <span className="stat-label">Wind Peak</span>
                        <span className="stat-value">{windSpeed} km/h</span>
                    </div>
                </div>
                <div className="weather-stat">
                    <CloudRain size={20} />
                    <div className="stat-info">
                        <span className="stat-label">Forecast</span>
                        <span className="stat-value">{desc}</span>
                    </div>
                </div>
                <div className="weather-stat">
                    <Sunrise size={20} />
                    <div className="stat-info">
                        <span className="stat-label">Sunrise</span>
                        <span className="stat-value">{sunriseTime}</span>
                    </div>
                </div>
                <div className="weather-stat">
                    <Sunset size={20} />
                    <div className="stat-info">
                        <span className="stat-label">Sunset</span>
                        <span className="stat-value">{sunsetTime}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
