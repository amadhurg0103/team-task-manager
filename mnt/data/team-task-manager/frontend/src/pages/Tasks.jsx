import { useEffect, useState } from 'react';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', project: '', assignedTo: '', dueDate: '' });
  const [message, setMessage] = useState('');

  const loadData = async () => {
    const [taskRes, projectRes, userRes] = await Promise.all([
      api.get('/tasks'),
      api.get('/projects'),
      api.get('/auth/users')
    ]);
    setTasks(taskRes.data);
    setProjects(projectRes.data);
    setUsers(userRes.data);
  };

  useEffect(() => { loadData(); }, []);

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', form);
      setForm({ title: '', description: '', project: '', assignedTo: '', dueDate: '' });
      setMessage('Task created successfully');
      loadData();
    } catch (err) { setMessage(err.response?.data?.message || 'Error creating task'); }
  };

  const updateStatus = async (taskId, status) => {
    await api.patch(`/tasks/${taskId}/status`, { status });
    loadData();
  };

  const deleteTask = async (taskId) => {
    await api.delete(`/tasks/${taskId}`);
    loadData();
  };

  return (
    <div>
      <h1>Tasks</h1>
      {user.role === 'admin' && (
        <form className="form-card" onSubmit={createTask}>
          <h3>Create Task</h3>
          {message && <p className="muted">{message}</p>}
          <input placeholder="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}>
            <option value="">Select project</option>
            {projects.map((p) => <option key={p._id} value={p._id}>{p.title}</option>)}
          </select>
          <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
            <option value="">Assign to</option>
            {users.map((u) => <option key={u._id} value={u._id}>{u.name} - {u.role}</option>)}
          </select>
          <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <button>Create Task</button>
        </form>
      )}

      <div className="list">
        {tasks.map((task) => {
          const isOverdue = task.status !== 'completed' && new Date(task.dueDate) < new Date();
          return (
            <div className={`card ${isOverdue ? 'overdue' : ''}`} key={task._id}>
              <h3>{task.title}</h3>
              <p>{task.description || 'No description'}</p>
              <p><b>Project:</b> {task.project?.title}</p>
              <p><b>Assigned To:</b> {task.assignedTo?.name}</p>
              <p><b>Due:</b> {new Date(task.dueDate).toLocaleDateString()}</p>
              <select value={task.status} onChange={(e) => updateStatus(task._id, e.target.value)}>
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              {user.role === 'admin' && <button className="danger" onClick={() => deleteTask(task._id)}>Delete</button>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
