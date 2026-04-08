import React from 'react';
import { TodoSection } from './TodoSection';
import { WeatherSection } from './WeatherSection';

export function DashboardCard({ selectedDate, weatherData, isLoading }) {
    return (
        <div className="dashboard-card">
            <div className="dashboard-grid">
                <TodoSection selectedDate={selectedDate} />
                <div className="divider"></div>
                <WeatherSection
                    selectedDate={selectedDate}
                    weatherData={weatherData}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
}
