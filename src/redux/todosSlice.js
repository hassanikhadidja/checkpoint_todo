// src/redux/todosSlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  filter: 'all', // 'all' | 'done' | 'notdone'
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: nanoid(),
        description: action.payload,
        isDone: false,
      });
    },

    toggleDone: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },

    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        task.description = description;
      }
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleDone, editTask, setFilter } = todosSlice.actions;
export default todosSlice.reducer;