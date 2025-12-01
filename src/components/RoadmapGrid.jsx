import React from 'react';
import { useNavigate } from 'react-router-dom';
import RoadmapCard from './RoadmapCard';
import './RoadmapGrid.css';

function RoadmapGrid({ items, setItems }) {
  const navigate = useNavigate();

  const handleStatusChange = (id, newStatus) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleCardClick = (id) => {
    navigate(`/item/${id}`);
  };

  return (
    <div className="roadmap-container">
      <div className="roadmap-grid">
        {items.map((item) => (
          <RoadmapCard
            key={item.id}
            item={item}
            onClick={() => handleCardClick(item.id)}
            onStatusChange={(status) => handleStatusChange(item.id, status)}
          />
        ))}
      </div>
    </div>
  );
}

export default RoadmapGrid;
