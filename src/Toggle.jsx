import { useState } from 'react';
import './Toggle.css';

function Toggle() {
  const [isDayMode, setIsDayMode] = useState(true);

  const handleToggle = () => {
    setIsDayMode(!isDayMode);
  };

  return (
    <div className={`page ${isDayMode ? 'day-mode' : 'night-mode'}`}>
      <div className="content">
        <h1 className="title">
          {isDayMode ? '☀️ Day Mode' : '🌙 Night Mode'}
        </h1>
        
        <p className="description">
          {isDayMode 
            ? 'Enjoy the brightness and energy of daytime!' 
            : 'Relax with the calm and soothing night theme.'}
        </p>

        <button 
          className="mode-toggle-btn"
          onClick={handleToggle}
        >
          <span className="toggle-icon">
            {isDayMode ? '🌙' : '☀️'}
          </span>
          <span className="toggle-label">
            Switch to {isDayMode ? 'Night' : 'Day'} Mode
          </span>
        </button>

        <div className="info-card">
          <h2>Current Mode Details</h2>
          <ul>
            <li><strong>Mode:</strong> {isDayMode ? 'Day' : 'Night'}</li>
            <li><strong>Theme:</strong> {isDayMode ? 'Light' : 'Dark'}</li>
            <li><strong>Status:</strong> {isDayMode ? 'Active & Bright' : 'Calm & Relaxed'}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Toggle;