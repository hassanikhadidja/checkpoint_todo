// src/App.jsx
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css'; // you'll create this
import { Provider } from 'react-redux';
import { store } from './redux/store';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Todo App</h1>
      </header>

      <Provider store={store}>
      <AddTask />
      <ListTask />
    </Provider>
    </div>
  );
}

export default App;