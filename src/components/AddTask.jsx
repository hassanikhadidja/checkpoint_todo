// src/components/AddTask.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/todosSlice';

export default function AddTask() {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim()) {
      dispatch(addTask(description.trim()));
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="What needs to be done?"
        className="task-input"
      />
      <button type="submit" className="add-btn">Add Task</button>
    </form>
  );
}