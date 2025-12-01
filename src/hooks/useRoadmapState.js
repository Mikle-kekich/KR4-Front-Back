import { useState } from 'react';
import { calculateProgress } from '../utils/progressCalculator';

export function useRoadmapState() {
  const [roadmap, setRoadmap] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  const loadRoadmap = (json) => {
    try {
      if (!json.name || !json.items || !Array.isArray(json.items)) {
        throw new Error('Некорректная структура JSON');
      }

      setRoadmap({
        name: json.name,
        description: json.description || ''
      });

      const loadedItems = json.items.map((item) => ({
        id: item.id || Math.random().toString(36).substr(2, 9),
        title: item.title,
        description: item.description || '',
        resources: item.resources || [],
        status: item.status || 'not-started',
        notes: item.notes || '',
        deadline: item.deadline || ''
      }));

      setItems(loadedItems);
      setError(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const exportRoadmap = (roadmapData, itemsData) => {
    const exportData = {
      name: roadmapData.name,
      description: roadmapData.description,
      items: itemsData,
      exportedAt: new Date().toISOString()
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${roadmapData.name.replace(/\s+/g, '_')}_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const progress = calculateProgress(items);

  return {
    roadmap,
    items,
    setItems,
    progress,
    loadRoadmap,
    exportRoadmap,
    error,
    setError
  };
}
