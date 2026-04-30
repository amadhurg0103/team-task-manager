import { useEffect, useState } from 'react';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    api.get('/projects/dashboard').then(({ data }) => setStats(data));
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <p className="muted">Welcome, {user.name}. You are logged in as {user.role}.</p>
      <div className="grid">
        <div className="card"><h3>Projects</h3><p>{stats.totalProjects}</p></div>
        <div className="card"><h3>Total Tasks</h3><p>{stats.totalTasks}</p></div>
        <div className="card"><h3>Todo</h3><p>{stats.todo}</p></div>
        <div className="card"><h3>In Progress</h3><p>{stats.inProgress}</p></div>
        <div className="card"><h3>Completed</h3><p>{stats.completed}</p></div>
        <div className="card overdue"><h3>Overdue</h3><p>{stats.overdue}</p></div>
      </div>
    </div>
  );
}
