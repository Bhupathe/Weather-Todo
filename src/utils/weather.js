import { Sun, Cloud, CloudRain, CloudLightning, CloudSnow, Wind } from 'lucide-react';

const API_URL = "https://api.open-meteo.com/v1/forecast";

export const fetchWeather = async (lat = 52.52, lon = 13.41) => {
    try {
        const params = new URLSearchParams({
            latitude: lat.toString(),
            longitude: lon.toString(),
            daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min', 'sunrise', 'sunset', 'wind_speed_10m_max', 'wind_gusts_10m_max', 'wind_direction_10m_dominant'].join(','),
            hourly: ['temperature_2m', 'rain', 'showers', 'snowfall', 'snow_depth', 'visibility', 'weather_code', 'surface_pressure', 'temperature_120m'].join(','),
            timezone: 'auto'
        });

        const response = await fetch(`${API_URL}?${params.toString()}`);
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }
        return await response.json();
    } catch (error) {
        console.error('Weather fetch error:', error);
        return null;
    }
};

// Map WMO weather codes to user-friendly descriptions and Lucide icons
export const getWeatherDetails = (code) => {
    // WMO Weather interpretation codes (https://open-meteo.com/en/docs)
    if (code === 0) return { desc: 'Clear sky', icon: Sun };
    if ([1, 2, 3].includes(code)) return { desc: 'Partly cloudy', icon: Cloud };
    if ([45, 48].includes(code)) return { desc: 'Foggy', icon: Cloud };
    if ([51, 53, 55, 56, 57].includes(code)) return { desc: 'Drizzle', icon: CloudRain };
    if ([61, 63, 65, 66, 67].includes(code)) return { desc: 'Rain', icon: CloudRain };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { desc: 'Snow', icon: CloudSnow };
    if ([80, 81, 82].includes(code)) return { desc: 'Showers', icon: CloudRain };
    if ([95, 96, 99].includes(code)) return { desc: 'Thunderstorm', icon: CloudLightning };

    return { desc: 'Unknown', icon: Sun };
};
