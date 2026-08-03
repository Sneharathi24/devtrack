import { FiTrash2, FiClock } from 'react-icons/fi';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'low': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'high': return 'badge-error';
      case 'critical': return 'badge-error bg-error-color text-white';
      default: return 'badge-primary';
    }
  };

  const getStatusBorder = (status) => {
    switch(status) {
      case 'todo': return 'border-l-4 border-text-secondary';
      case 'in-progress': return 'border-l-4 border-primary-color';
      case 'review': return 'border-l-4 border-warning-color';
      case 'done': return 'border-l-4 border-success-color';
      default: return '';
    }
  };

  return (
    <div className={`bg-bg-secondary rounded-lg shadow-sm border border-border-color p-3 mb-3 hover:shadow-md transition-shadow ${getStatusBorder(task.status)} animate-slide-in`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-text-primary text-sm">{task.title}</h4>
        {onDelete && (
          <button onClick={() => onDelete(task._id || task.id)} className="text-text-secondary hover:text-error-color transition-colors">
            <FiTrash2 size={14} />
          </button>
        )}
      </div>
      
      {task.description && (
        <p className="text-xs text-text-secondary mb-3 line-clamp-2">{task.description}</p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`badge text-[10px] px-2 py-0.5 ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
        
        {task.dueDate && (
          <div className="flex items-center text-[10px] text-text-secondary gap-1">
            <FiClock />
            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>
      
      {onUpdate && (
        <div className="mt-3 pt-3 border-t border-border-color">
          <select 
            className="w-full bg-bg-input text-text-primary text-xs border border-border-color rounded p-1"
            value={task.status}
            onChange={(e) => onUpdate(task._id || task.id, { status: e.target.value })}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
