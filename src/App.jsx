import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import RoadmapGrid from './components/RoadmapGrid';
import DetailPage from './components/DetailPage';
import { useRoadmapState } from './hooks/useRoadmapState';

function App() {
  const {
    roadmap,
    items,
    setItems,
    progress,
    loadRoadmap,
    exportRoadmap,
    error,
    setError
  } = useRoadmapState();

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        loadRoadmap(json);
        setError(null);
      } catch (err) {
        setError('Ошибка: неверный формат JSON файла');
      }
    };
    reader.readAsText(file);
  };

  return (
    <Router>
      <div className="app-container">
        {error && <div className="error-banner">{error}</div>}
        
        <Header 
          roadmap={roadmap}
          progress={progress}
          onExport={() => exportRoadmap(roadmap, items)}
        />

        <Routes>
          <Route
            path="/"
            element={
              <main className="app-main">
                {!roadmap ? (
                  <div className="upload-section">
                    <div className="upload-card">
                      <h2>Загрузить дорожную карту</h2>
                      <p>Выберите JSON файл с вашей дорожной картой</p>
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleFileUpload}
                        className="file-input"
                      />
                      <p className="upload-hint">
                        Файл должен содержать поля: name, description, items (массив объектов с id, title, description, resources)
                      </p>
                    </div>
                  </div>
                ) : (
                  <RoadmapGrid items={items} setItems={setItems} />
                )}
              </main>
            }
          />
          <Route
            path="/item/:id"
            element={
              <DetailPage
                items={items}
                setItems={setItems}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
