import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DetailPage.css';

function DetailPage({ items, setItems }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = items.find((i) => i.id === id);
  const [isEditing, setIsEditing] = useState(false);
  const [note, setNote] = useState(item?.notes || '');
  const [deadline, setDeadline] = useState(item?.deadline || '');

  if (!item) {
    return (
      <div className="detail-container">
        <div className="detail-not-found">
          <h2>Пункт не найден</h2>
          <button onClick={() => navigate('/')} className="btn-back">
            ← Вернуться на главную
          </button>
        </div>
      </div>
    );
  }

  const statusConfig = {
    'not-started': { label: 'Не начата', color: '#e5e7eb' },
    'in-progress': { label: 'В работе', color: '#fbbf24' },
    'completed': { label: 'Выполнена', color: '#10b981' }
  };

  const handleSaveNote = () => {
    setItems(
      items.map((i) =>
        i.id === id
          ? { ...i, notes: note, deadline: deadline }
          : i
      )
    );
    setIsEditing(false);
  };

  const handleDeleteNote = () => {
    setItems(
      items.map((i) =>
        i.id === id ? { ...i, notes: '', deadline: '' } : i
      )
    );
    setNote('');
    setDeadline('');
  };

  const handleStatusChange = (newStatus) => {
    setItems(
      items.map((i) =>
        i.id === id ? { ...i, status: newStatus } : i
      )
    );
  };

  const status = item.status || 'not-started';
  const config = statusConfig[status];

  return (
    <div className="detail-container">
      <div className="detail-wrapper">
        <button
          onClick={() => navigate('/')}
          className="btn-back-small"
          title="Вернуться на главную"
        >
          ← Назад
        </button>

        <div className="detail-card">
          <div className="detail-header">
            <h1>{item.title}</h1>
            <span
              className="status-badge-detail"
              style={{ backgroundColor: config.color }}
            >
              {config.label}
            </span>
          </div>

          <p className="detail-description">{item.description}</p>

          {item.resources && item.resources.length > 0 && (
            <div className="resources-section">
              <h3>Полезные ресурсы</h3>
              <ul className="resources-list">
                {item.resources.map((resource, idx) => (
                  <li key={idx}>
                    <a
                      href={resource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resource-link"
                    >
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="control-section">
            <div className="status-control">
              <label>Статус:</label>
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="status-select"
              >
                <option value="not-started">Не начата</option>
                <option value="in-progress">В работе</option>
                <option value="completed">Выполнена</option>
              </select>
            </div>

            <div className="deadline-control">
              <label>Желаемая дата завершения:</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="date-input"
              />
            </div>
          </div>

          <div className="notes-section">
            <div className="notes-header">
              <h3>Ваши заметки</h3>
              {note && !isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-edit"
                >
                  ✏️ Редактировать
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="notes-editor">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Введите вашу заметку..."
                  className="notes-textarea"
                  rows="8"
                />
                <div className="notes-actions">
                  <button
                    onClick={handleSaveNote}
                    className="btn-save"
                  >
                    💾 Сохранить
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setNote(item.notes || '');
                    }}
                    className="btn-cancel"
                  >
                    ✕ Отмена
                  </button>
                  {note && (
                    <button
                      onClick={handleDeleteNote}
                      className="btn-delete"
                    >
                      🗑️ Удалить заметку
                    </button>
                  )}
                </div>
              </div>
            ) : note ? (
              <div className="notes-display">
                <p>{note}</p>
              </div>
            ) : (
              <div className="notes-empty">
                <p>Заметок нет</p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-add-note"
                >
                  + Добавить заметку
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
