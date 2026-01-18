import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import './App.css'; 

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks_data");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('Toutes');

  useEffect(() => {
    localStorage.setItem("tasks_data", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const filteredTasks = tasks.filter(t => {
    if (filter === 'En cours') return !t.completed;
    if (filter === 'Terminées') return t.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>Ma To-Do</h1>
      <TaskForm onAdd={addTask} />
      <Filters currentFilter={filter} setFilter={setFilter} />
      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
      <div className="counter">
        {tasks.filter(t => !t.completed).length} tâches restantes
      </div>
    </div>
  );
}