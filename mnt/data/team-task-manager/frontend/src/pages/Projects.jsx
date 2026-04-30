import { useEffect, useState } from 'react';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [message, setMessage] = useState('');

  const loadProjects = async () => {
    const { data } = await api.get('/projects');
    setProjects(data);
  };

  useEffect(() => { loadProjects(); }, []);

  const createProject = async (e) => {
    e.preventDefault();
    try {
      await api.post('/projects', form);
      setForm({ title: '', description: '' });
      setMessage('Project created successfully');
      loadProjects();
    } catch (err) { setMessage(err.response?.data?.message || 'Error creating project'); }
  };

  return (
    <div>
      <h1>Projects</h1>
      {user.role === 'admin' && (
        <form className="form-card" onSubmit={createProject}>
          <h3>Create Project</h3>
          {message && <p className="muted">{message}</p>}
          <input placeholder="Project title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button>Create Project</button>
        </form>
      )}

      <div className="list">
        {projects.map((project) => (
          <div className="card" key={project._id}>
            <h3>{project.title}</h3>
            <p>{project.description || 'No description'}</p>
            <p><b>Admin:</b> {project.admin?.name}</p>
            <p><b>Members:</b> {project.members?.map((m) => m.name).join(', ') || 'No members'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
