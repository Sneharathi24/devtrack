import { FiGithub, FiTrash2, FiEdit2, FiClock } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project, onDelete, onEdit }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'badge-success';
      case 'on-hold': return 'badge-warning';
      case 'completed': return 'badge-info';
      default: return 'badge-primary';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'low': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'high': return 'badge-error';
      case 'critical': return 'badge-error bg-error-color text-white';
      default: return 'badge-primary';
    }
  };

  const calculateProgress = () => {
    if (!project.tasks || project.tasks.length === 0) return 0;
    const completed = project.tasks.filter(t => t.status === 'done').length;
    return Math.round((completed / project.tasks.length) * 100);
  };

  const progress = calculateProgress();

  const handleCardClick = (e) => {
    // Prevent navigation if clicking buttons
    if (e.target.closest('button') || e.target.closest('a')) return;
    navigate(`/projects/${project._id || project.id}`);
  };

  return (
    <div 
      className="glass-card p-5 animate-fade-in flex flex-col cursor-pointer hover:border-primary-color transition-colors"
      onClick={handleCardClick}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-text-primary truncate pr-2">{project.title}</h3>
        <div className="flex gap-2">
          {project.githubRepo && (
            <a href={project.githubRepo} target="_blank" rel="noopener noreferrer" className="p-1.5 text-text-secondary hover:text-primary-color bg-bg-input rounded-md transition-colors" title="GitHub Repo">
              <FiGithub size={18} />
            </a>
          )}
        </div>
      </div>
      
      <p className="text-text-secondary text-sm mb-4 line-clamp-2 flex-grow">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`badge ${getStatusColor(project.status)}`}>{project.status}</span>
        <span className={`badge ${getPriorityColor(project.priority)}`}>{project.priority}</span>
      </div>

      {project.techStack && project.techStack.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {project.techStack.slice(0, 3).map((tech, idx) => (
            <span key={idx} className="text-xs px-2 py-1 bg-bg-input border border-border-color rounded-md text-text-secondary">
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="text-xs px-2 py-1 bg-bg-input border border-border-color rounded-md text-text-secondary">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="mb-4">
        <div className="flex justify-between text-xs text-text-secondary mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-bg-input rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-primary-gradient transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-border-color mt-auto">
        <div className="flex items-center text-xs text-text-secondary gap-1">
          <FiClock />
          <span>{project.deadline ? new Date(project.deadline).toLocaleDateString() : 'No deadline'}</span>
        </div>
        <div className="flex gap-2">
          {onEdit && (
            <button onClick={(e) => { e.stopPropagation(); onEdit(project); }} className="p-1.5 text-text-secondary hover:text-accent-color transition-colors">
              <FiEdit2 size={16} />
            </button>
          )}
          {onDelete && (
            <button onClick={(e) => { e.stopPropagation(); onDelete(project._id || project.id); }} className="p-1.5 text-text-secondary hover:text-error-color transition-colors">
              <FiTrash2 size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
