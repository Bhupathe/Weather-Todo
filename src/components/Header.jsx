import React from 'react';

export function Header() {
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    return (
        <header className="app-header">
            <div className="header-left">
                <h1 className="app-title">Smart Planner</h1>
                <p className="app-date">{today}</p>
            </div>
            <div className="header-right">
                {/* Future Theme Toggle placeholder */}
                <span className="location-badge">My Location</span>
            </div>
        </header>
    );
}
