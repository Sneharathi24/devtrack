import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectApi, taskApi } from '../services/api';
import TaskCard from '../components/TaskCard';
import Modal from '../components/Modal';
import { FiArrowLeft, FiPlus, FiGithub, FiClock } from 'react-icons/fi';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeColumn, setActiveColumn] = useState('todo');
  
  const [taskData, setTaskData] = useState({
    title: '', description: '', status: 'todo', priority: 'medium', dueDate: ''
  });

  const fetchProjectData = async () => {
    try {
      const [projRes, tasksRes] = await Promise.all([
        projectApi.getProject(id),
        taskApi.getTasks(id)
      ]);
      setProject(projRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
    // eslint-disable-next-line
  }, [id]);

  const handleOpenTaskModal = (task = null, column = 'todo') => {
    if (task) {
      setEditingTask(task);
      setTaskData({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate ? task.dueDate.substring(0, 10) : ''
      });
    } else {
      setEditingTask(null);
      setTaskData({
        title: '', description: '', status: column, priority: 'medium', dueDate: ''
      });
    }
    setActiveColumn(column);
    setIsTaskModalOpen(true);
  };

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await taskApi.updateTask(id, editingTask._id || editingTask.id, taskData);
      } else {
        await taskApi.createTask(id, taskData);
      }
      setIsTaskModalOpen(false);
      fetchProjectData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTaskUpdate = async (taskId, updates) => {
    try {
      await taskApi.updateTask(id, taskId, updates);
      fetchProjectData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTaskDelete = async (taskId) => {
    if (window.confirm('Delete this task?')) {
      try {
        await taskApi.deleteTask(id, taskId);
        fetchProjectData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const columns = [
    { id: 'todo', title: 'To Do', color: 'border-t-text-secondary' },
    { id: 'in-progress', title: 'In Progress', color: 'border-t-primary-color' },
    { id: 'review', title: 'Review', color: 'border-t-warning-color' },
    { id: 'done', title: 'Done', color: 'border-t-success-color' }
  ];

  if (loading) {
    return <div className="animate-pulse"><div className="skeleton h-12 w-48 mb-8"></div><div className="skeleton h-48 w-full mb-8"></div><div className="grid grid-cols-4 gap-4"><div className="skeleton h-96"></div><div className="skeleton h-96"></div><div className="skeleton h-96"></div><div className="skeleton h-96"></div></div></div>;
  }

  if (!project) return <div>Project not found</div>;

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'badge-success';
      case 'on-hold': return 'badge-warning';
      case 'completed': return 'badge-info';
      default: return 'badge-primary';
    }
  };

  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const progress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <div className="animate-fade-in">
      <Link to="/projects" className="inline-flex items-center text-text-secondary hover:text-primary-color mb-6 transition-colors gap-2">
        <FiArrowLeft /> Back to Projects
      </Link>

      <div className="glass-card p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-color/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        
        <div className="relative z-10">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`badge ${getStatusColor(project.status)}`}>{project.status}</span>
                <span className={`badge bg-bg-input text-text-secondary border-border-color`}>{project.priority} priority</span>
                
                {project.deadline && (
                  <div className="flex items-center text-sm text-text-secondary gap-1">
                    <FiClock /> {new Date(project.deadline).toLocaleDateString()}
                  </div>
                )}
                
                {project.githubRepo && (
                  <a href={project.githubRepo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-primary-color hover:underline">
                    <FiGithub /> Repository
                  </a>
                )}
              </div>
            </div>
            
            <button onClick={() => handleOpenTaskModal(null, 'todo')} className="btn btn-primary shadow-lg shadow-primary-color/20">
              <FiPlus size={20} /> Add Task
            </button>
          </div>

          <p className="text-text-secondary max-w-3xl mb-6">{project.description}</p>

          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, i) => (
                <span key={i} className="px-3 py-1 bg-bg-input border border-border-color rounded-full text-xs font-medium text-text-secondary">
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div>
            <div className="flex justify-between text-sm font-medium mb-2">
              <span className="text-text-primary">Project Progress</span>
              <span className="text-primary-color">{progress}%</span>
            </div>
            <div className="w-full bg-bg-input rounded-full h-2.5 overflow-hidden border border-border-color/50">
              <div className="h-full bg-primary-gradient transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Task Board */}
      <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          return (
            <div key={col.id} className={`flex-shrink-0 w-80 glass-card bg-bg-secondary/50 rounded-xl flex flex-col max-h-[700px] border-t-4 ${col.color}`}>
              <div className="p-4 border-b border-border-color flex justify-between items-center bg-bg-glass rounded-t-xl">
                <h3 className="font-bold text-text-primary flex items-center gap-2">
                  {col.title}
                  <span className="bg-bg-input text-text-secondary text-xs py-0.5 px-2 rounded-full">{colTasks.length}</span>
                </h3>
                <button onClick={() => handleOpenTaskModal(null, col.id)} className="p-1.5 text-text-secondary hover:text-primary-color hover:bg-bg-input rounded-md transition-colors">
                  <FiPlus />
                </button>
              </div>
              
              <div className="p-3 flex-1 overflow-y-auto min-h-[150px]">
                {colTasks.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-text-secondary text-sm italic border-2 border-dashed border-border-color rounded-lg py-8 opacity-50">
                    No tasks here
                  </div>
                ) : (
                  colTasks.map(task => (
                    <div key={task._id || task.id} onClick={() => handleOpenTaskModal(task, col.id)} className="cursor-pointer">
                      <TaskCard 
                        task={task} 
                        onUpdate={handleTaskUpdate} 
                        onDelete={handleTaskDelete} 
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title={editingTask ? "Edit Task" : "Add Task"}>
        <form onSubmit={handleTaskSubmit}>
          <div className="form-group">
            <label>Task Title *</label>
            <input required type="text" className="form-control" value={taskData.title} onChange={e => setTaskData({...taskData, title: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows="3" value={taskData.description} onChange={e => setTaskData({...taskData, description: e.target.value})}></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Status</label>
              <select className="form-control" value={taskData.status} onChange={e => setTaskData({...taskData, status: e.target.value})}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select className="form-control" value={taskData.priority} onChange={e => setTaskData({...taskData, priority: e.target.value})}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input type="date" className="form-control" value={taskData.dueDate} onChange={e => setTaskData({...taskData, dueDate: e.target.value})} />
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" className="btn btn-secondary" onClick={() => setIsTaskModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingTask ? 'Save Task' : 'Add Task'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectDetail;
