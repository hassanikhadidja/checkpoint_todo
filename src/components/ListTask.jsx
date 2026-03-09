// src/components/ListTask.jsx
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/todosSlice';
import Task from './Task';

export default function ListTask() {
  const { tasks, filter } = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const getFilteredTasks = () => {
    if (filter === 'done')    return tasks.filter(t => t.isDone);
    if (filter === 'notdone') return tasks.filter(t => !t.isDone);
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="list-task">
      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => dispatch(setFilter('all'))}
        >
          All
        </button>
        <button
          className={filter === 'done' ? 'active' : ''}
          onClick={() => dispatch(setFilter('done'))}
        >
          Done
        </button>
        <button
          className={filter === 'notdone' ? 'active' : ''}
          onClick={() => dispatch(setFilter('notdone'))}
        >
          Pending
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-message">
          {filter === 'all' 
            ? "No tasks yet. Add one!" 
            : filter === 'done' 
              ? "No completed tasks yet" 
              : "No pending tasks"}
        </p>
      ) : (
        <div className="tasks-container">
          {filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}