const Task = require('../models/Task');

const getTasks = async (req, res) => {
  try {
    const { status } = req.query;
    const { projectId } = req.params;
    
    let query = { project: projectId };
    
    if (status) {
      query.status = status;
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTask = async (req, res) => {
  try {
    const { projectId, id } = req.params;
    const task = await Task.findOne({ _id: id, project: projectId });
    
    if (task) {
      res.json(task);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTask = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, status, priority, assignedTo, dueDate } = req.body;
    
    const task = new Task({
      title,
      description,
      status,
      priority,
      project: projectId,
      assignedTo,
      dueDate,
    });
    
    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { projectId, id } = req.params;
    const { title, description, status, priority, assignedTo, dueDate } = req.body;
    
    const task = await Task.findOne({ _id: id, project: projectId });
    
    if (task) {
      task.title = title || task.title;
      task.description = description || task.description;
      task.status = status || task.status;
      task.priority = priority || task.priority;
      task.assignedTo = assignedTo || task.assignedTo;
      task.dueDate = dueDate || task.dueDate;
      
      const updatedTask = await task.save();
      res.json(updatedTask);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { projectId, id } = req.params;
    const task = await Task.findOne({ _id: id, project: projectId });
    
    if (task) {
      await Task.deleteOne({ _id: task._id });
      res.json({ message: 'Task removed' });
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
