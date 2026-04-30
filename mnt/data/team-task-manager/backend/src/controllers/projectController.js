import Project from '../models/Project.js';
import Task from '../models/Task.js';

export const createProject = async (req, res) => {
  try {
    const { title, description, members = [] } = req.body;
    if (!title) return res.status(400).json({ message: 'Project title is required' });
    const project = await Project.create({ title, description, admin: req.user._id, members: [...new Set([...members, req.user._id.toString()])] });
    res.status(201).json(project);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export const getProjects = async (req, res) => {
  const filter = req.user.role === 'admin' ? { admin: req.user._id } : { members: req.user._id };
  const projects = await Project.find(filter).populate('admin', 'name email role').populate('members', 'name email role').sort({ createdAt: -1 });
  res.json(projects);
};

export const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id).populate('admin', 'name email role').populate('members', 'name email role');
  if (!project) return res.status(404).json({ message: 'Project not found' });
  const allowed = project.admin._id.equals(req.user._id) || project.members.some((m) => m._id.equals(req.user._id));
  if (!allowed) return res.status(403).json({ message: 'Access denied' });
  res.json(project);
};

export const addMember = async (req, res) => {
  const { userId } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (!project.admin.equals(req.user._id)) return res.status(403).json({ message: 'Only project admin can add members' });
  if (!project.members.map(String).includes(userId)) project.members.push(userId);
  await project.save();
  res.json(project);
};

export const getDashboard = async (req, res) => {
  const projects = await Project.find(req.user.role === 'admin' ? { admin: req.user._id } : { members: req.user._id });
  const projectIds = projects.map((p) => p._id);
  const taskFilter = req.user.role === 'admin' ? { project: { $in: projectIds } } : { assignedTo: req.user._id };
  const tasks = await Task.find(taskFilter);
  const now = new Date();
  res.json({
    totalProjects: projects.length,
    totalTasks: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    overdue: tasks.filter((t) => t.status !== 'completed' && new Date(t.dueDate) < now).length
  });
};
