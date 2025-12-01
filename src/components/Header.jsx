import React from 'react';
import './Header.css';

function Header({ roadmap, progress, onExport }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-title">
          <h1>{roadmap?.name || 'Трекер дорожных карт'}</h1>
          {roadmap?.description && (
            <p className="subtitle">{roadmap.description}</p>
          )}
        </div>

        {roadmap && (
          <div className="progress-bar-section">
            <div className="progress-bar-label">
              <span>Общий прогресс</span>
              <span className="progress-percent">{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {roadmap && (
          <button className="export-btn" onClick={onExport}>
            ⬇️ Экспортировать состояние
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
