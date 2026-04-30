import Task from '../models/Task.js';
import Project from '../models/Project.js';

export const createTask = async (req, res) => {
  try {
    const { title, description, project, assignedTo, dueDate } = req.body;
    if (!title || !project || !assignedTo || !dueDate) return res.status(400).json({ message: 'Title, project, assignedTo and dueDate are required' });
    const foundProject = await Project.findById(project);
    if (!foundProject) return res.status(404).json({ message: 'Project not found' });
    if (!foundProject.admin.equals(req.user._id)) return res.status(403).json({ message: 'Only admin can create tasks' });
    const task = await Task.create({ title, description, project, assignedTo, dueDate, createdBy: req.user._id });
    res.status(201).json(task);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export const getTasks = async (req, res) => {
  const projects = await Project.find(req.user.role === 'admin' ? { admin: req.user._id } : { members: req.user._id });
  const projectIds = projects.map((p) => p._id);
  const filter = req.user.role === 'admin' ? { project: { $in: projectIds } } : { assignedTo: req.user._id };
  const tasks = await Task.find(filter).populate('project', 'title').populate('assignedTo', 'name email').populate('createdBy', 'name email').sort({ createdAt: -1 });
  res.json(tasks);
};

export const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  const project = await Project.findById(task.project);
  const allowed = task.assignedTo.equals(req.user._id) || project.admin.equals(req.user._id);
  if (!allowed) return res.status(403).json({ message: 'Access denied' });
  task.status = status || task.status;
  await task.save();
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  const project = await Project.findById(task.project);
  if (!project.admin.equals(req.user._id)) return res.status(403).json({ message: 'Only admin can delete tasks' });
  await task.deleteOne();
  res.json({ message: 'Task deleted' });
};
