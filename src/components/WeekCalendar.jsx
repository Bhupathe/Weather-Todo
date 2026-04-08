import React, { useState, useEffect } from 'react';
import { format, startOfWeek, addDays, isSameDay, subWeeks, addWeeks } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

export function WeekCalendar({ selectedDate, onSelectDate, weatherData }) {
    // Track which week we're looking at, default to the week of the selected date.
    const [viewDate, setViewDate] = useState(selectedDate);

    // Sync viewDate if selectedDate changes outside (e.g., today button)
    useEffect(() => {
        setViewDate(selectedDate);
    }, [selectedDate]);

    const startDate = startOfWeek(viewDate, { weekStartsOn: 1 }); // Monday

    const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));

    const handlePrevWeek = () => setViewDate(prev => subWeeks(prev, 1));
    const handleNextWeek = () => setViewDate(prev => addWeeks(prev, 1));
    const handleToday = () => {
        const today = new Date();
        setViewDate(today);
        onSelectDate(today);
    };

    const currentMonthYear = format(startDate, 'MMMM yyyy');

    return (
        <div className="calendar-section">
            <div className="calendar-header">
                <h2 className="calendar-month">
                    <CalendarIcon size={20} className="text-primary" />
                    {currentMonthYear}
                </h2>
                <div className="calendar-nav">
                    <button className="nav-btn" onClick={handlePrevWeek} aria-label="Previous Week">
                        <ChevronLeft size={20} />
                    </button>
                    <button className="today-btn" onClick={handleToday}>
                        Today
                    </button>
                    <button className="nav-btn" onClick={handleNextWeek} aria-label="Next Week">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="calendar-container">
                <div className="calendar-scroll">
                    {weekDays.map((date, index) => {
                        const isSelected = isSameDay(date, selectedDate);
                        const isToday = isSameDay(date, new Date());

                        // Default values
                        let tempMax = '--';
                        let weatherCode = null;

                        // If weatherData is available, try to align it via index or date logic.
                        // Since Open-Meteo returns a 7-day forecast starting from today,
                        // we need to find the correct index in the daily array.
                        if (weatherData && weatherData.time) {
                            const dateString = format(date, 'yyyy-MM-dd');
                            const dayIndex = weatherData.time.indexOf(dateString);

                            if (dayIndex !== -1) {
                                tempMax = Math.round(weatherData.temperature_2m_max[dayIndex]);
                                weatherCode = weatherData.weather_code[dayIndex];
                            }
                        }

                        // Get icon component (we dynamically import or just show text for now,
                        // properly we should map the Weather Icon here but since Lucide icons are components,
                        // we'll use a helper if we had it imported. We'll simplify to just showing temp for now in mini view
                        // as per minimal design, or we can use the WMO mapper if we import it).

                        return (
                            <button
                                key={date.toISOString()}
                                className={`day-card ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                                onClick={() => onSelectDate(date)}
                            >
                                <span className="day-name">{format(date, 'EEE')}</span>
                                <span className="day-number">{format(date, 'd')}</span>
                                <div className="day-weather-mini">
                                    <span className="temp-mini">{tempMax}&deg;</span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
