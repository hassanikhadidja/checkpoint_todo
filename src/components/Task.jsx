// src/components/Task.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleDone, editTask } from '../redux/todosSlice';

export default function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDesc, setEditedDesc] = useState(task.description);
  const dispatch = useDispatch();

  const handleSave = () => {
    if (editedDesc.trim()) {
      dispatch(editTask({ id: task.id, description: editedDesc.trim() }));
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditedDesc(task.description);
      setIsEditing(false);
    }
  };

  // src/components/Task.jsx


return (
  <div className={`task ${task.isDone ? 'done' : ''}`}>
    <input
      type="checkbox"
      checked={task.isDone}
      onChange={() => dispatch(toggleDone(task.id))}
      className="task-checkbox"
    />

    {isEditing ? (
      <input
        type="text"
        value={editedDesc}
        onChange={(e) => setEditedDesc(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        autoFocus
        className="edit-input"
      />
    ) : (
      <div className="task-content">
        <span
          className="task-text"
          onDoubleClick={() => setIsEditing(true)}
        >
          {task.description}
        </span>

        <button
          className="edit-btn"
          onClick={() => setIsEditing(true)}
          title="Edit task"
        >
          ✏️ Edit
        </button>
      </div>
    )}

    
  </div>
); 
}