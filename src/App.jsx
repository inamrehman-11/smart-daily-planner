import React, { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('planner-tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    localStorage.setItem('planner-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim() || !time) return;

    const newTask = {
      id: Date.now(),
      title: title,
      time: time,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);
    setTitle('');
    setTime('');
  };

  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
  };

  // Dynamic Stats Calculation
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.isCompleted).length;

  // Format Current Date
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="main-wrapper">
      {/* 1. Main Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">⚡</span> SmartPlanner
          </div>
          <div className="current-date">{currentDate}</div>
        </div>
      </nav>

      <div className="app-container">
        {/* App Sub-Header / Welcome */}
        <header className="app-header">
          <h2>Manage Your Day</h2>
          <p>Stay organized, focused, and productive.</p>
        </header>

        {/* 2. Stats Dashboard Widget */}
        <div className="stats-badge-container">
          <div className="stat-card">
            <span className="stat-num">{totalTasks}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
          <div className="stat-card">
            <span className="stat-num completed-num">{completedTasks}/{totalTasks}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAddTask} className="task-form">
          <input 
            type="text" 
            placeholder="What's your next task?..." 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input 
            type="time" 
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
          <button type="submit">Add</button>
        </form>

        {/* Tasks List Section */}
        <div className="tasks-container">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📅</span>
              <p>No tasks for today. Add something to get started!</p>
            </div>
          ) : (
            <ul className="tasks-list">
              {tasks.map((task) => (
                <li 
                  key={task.id} 
                  className={`task-item ${task.isCompleted ? 'completed' : ''}`}
                >
                  <div className="task-info">
                    <span className="task-title">{task.title}</span>
                    <span className="task-time">⏰ {task.time}</span>
                  </div>
                  
                  <div className="task-actions">
                    <button 
                      onClick={() => toggleComplete(task.id)}
                      className="btn-complete"
                    >
                      {task.isCompleted ? '✓ Done' : 'Complete'}
                    </button>
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="btn-delete"
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* 3. Professional Footer */}
      <footer className="main-footer">
        <p>&copy; {new Date().getFullYear()} Smart Planner. Built with React.js</p>
        <p className="footer-credit">Developed by Inam Ur Rehman</p>
      </footer>
    </div>
  );
}

export default App;