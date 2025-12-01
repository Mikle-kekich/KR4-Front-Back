import React from 'react';
import './RoadmapCard.css';

function RoadmapCard({ item, onClick, onStatusChange }) {
  const statusConfig = {
    'not-started': { label: 'Не начата', color: '#e5e7eb', icon: '○' },
    'in-progress': { label: 'В работе', color: '#fbbf24', icon: '◐' },
    'completed': { label: 'Выполнена', color: '#10b981', icon: '✓' }
  };

  const status = item.status || 'not-started';
  const config = statusConfig[status];

  const handleStatusClick = (e) => {
    e.stopPropagation();
    const statuses = ['not-started', 'in-progress', 'completed'];
    const currentIndex = statuses.indexOf(status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    onStatusChange(nextStatus);
  };

  return (
    <div className="roadmap-card" onClick={onClick}>
      <div className="card-header" style={{ borderLeftColor: config.color }}>
        <h3 className="card-title">{item.title}</h3>
      </div>

      <div className="card-body">
        {item.description && (
          <p className="card-description">{item.description}</p>
        )}
      </div>

      <div className="card-footer">
        <button
          className="status-badge"
          style={{ backgroundColor: config.color }}
          onClick={handleStatusClick}
          title="Кликните для изменения статуса"
        >
          <span className="status-icon">{config.icon}</span>
          <span className="status-label">{config.label}</span>
        </button>
      </div>
    </div>
  );
}

export default RoadmapCard;
