const Project = require('../models/Project');
const Task = require('../models/Task');

const getProjects = async (req, res) => {
  try {
    const { search, status, priority } = req.query;
    
    let query = { owner: req.user._id };
    
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (status) {
      query.status = status;
    }
    if (priority) {
      query.priority = priority;
    }

    const projects = await Project.find(query).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProject = async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
    
    if (project) {
      res.json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description, status, priority, githubRepo, techStack, deadline } = req.body;
    
    const project = new Project({
      title,
      description,
      status,
      priority,
      githubRepo,
      techStack,
      deadline,
      owner: req.user._id,
    });
    
    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const { title, description, status, priority, githubRepo, techStack, deadline } = req.body;
    
    const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
    
    if (project) {
      project.title = title || project.title;
      project.description = description || project.description;
      project.status = status || project.status;
      project.priority = priority || project.priority;
      project.githubRepo = githubRepo || project.githubRepo;
      project.techStack = techStack || project.techStack;
      project.deadline = deadline || project.deadline;
      
      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
    
    if (project) {
      await Task.deleteMany({ project: project._id });
      await Project.deleteOne({ _id: project._id });
      res.json({ message: 'Project removed' });
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
};
