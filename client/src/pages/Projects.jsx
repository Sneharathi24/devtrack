import { useState, useEffect } from 'react';
import { projectApi } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import { FiPlus, FiFilter } from 'react-icons/fi';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    title: '', description: '', status: 'active', priority: 'medium', githubRepo: '', techStack: '', deadline: ''
  });

  const fetchProjects = async () => {
    try {
      const res = await projectApi.getProjects();
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        description: project.description,
        status: project.status,
        priority: project.priority,
        githubRepo: project.githubRepo || '',
        techStack: project.techStack ? project.techStack.join(', ') : '',
        deadline: project.deadline ? project.deadline.substring(0, 10) : ''
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: '', description: '', status: 'active', priority: 'medium', githubRepo: '', techStack: '', deadline: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      techStack: formData.techStack.split(',').map(s => s.trim()).filter(s => s)
    };

    try {
      if (editingProject) {
        await projectApi.updateProject(editingProject._id || editingProject.id, payload);
      } else {
        await projectApi.createProject(payload);
      }
      setIsModalOpen(false);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectApi.deleteProject(id);
        fetchProjects();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredProjects = projects.filter(p => {
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || p.priority === filterPriority;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  return (
    <div className="animate-fade-in h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="text-text-secondary mt-1">Manage and track your active projects</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          <FiPlus size={20} /> New Project
        </button>
      </div>

      <div className="glass-card p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex items-center gap-2 text-text-secondary">
          <FiFilter /> <span>Filter:</span>
        </div>
        <select 
          className="form-control w-full md:w-48 py-2"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="on-hold">On Hold</option>
          <option value="completed">Completed</option>
        </select>
        
        <select 
          className="form-control w-full md:w-48 py-2"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="all">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>

        <input 
          type="text"
          placeholder="Search projects..."
          className="form-control flex-1 py-2"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton h-64"></div>)}
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map(project => (
            <ProjectCard 
              key={project._id || project.id} 
              project={project} 
              onDelete={handleDelete}
              onEdit={() => handleOpenModal(project)}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
          <div className="w-48 h-48 mb-6 bg-bg-glass rounded-full flex items-center justify-center">
            <FiFolder size={64} className="text-text-secondary opacity-50" />
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No projects found</h3>
          <p className="text-text-secondary max-w-md">Get started by creating a new project to organize your tasks and collaborate with your team.</p>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingProject ? "Edit Project" : "New Project"}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input required type="text" className="form-control" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Status</label>
              <select className="form-control" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="active">Active</option>
                <option value="on-hold">On Hold</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select className="form-control" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Tech Stack (comma-separated)</label>
            <input type="text" className="form-control" placeholder="React, Node, MongoDB" value={formData.techStack} onChange={e => setFormData({...formData, techStack: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>GitHub Repo URL</label>
              <input type="url" className="form-control" value={formData.githubRepo} onChange={e => setFormData({...formData, githubRepo: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Deadline</label>
              <input type="date" className="form-control" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingProject ? 'Save Changes' : 'Create Project'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Projects;
