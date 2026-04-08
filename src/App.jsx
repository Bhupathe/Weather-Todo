import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { WeekCalendar } from './components/WeekCalendar';
import { DashboardCard } from './components/DashboardCard';
import { fetchWeather } from './utils/weather';
import './index.css';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weatherData, setWeatherData] = useState(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState(true);

  useEffect(() => {
    const loadWeather = async () => {
      setIsLoadingWeather(true);
      const data = await fetchWeather();
      setWeatherData(data);
      setIsLoadingWeather(false);
    };

    loadWeather();
  }, []);

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <WeekCalendar
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          weatherData={weatherData?.daily}
        />
        <DashboardCard
          selectedDate={selectedDate}
          weatherData={weatherData}
          isLoading={isLoadingWeather}
        />
      </main>
    </div>
  );
}

export default App;
