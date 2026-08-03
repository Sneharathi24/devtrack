import { NavLink } from 'react-router-dom';
import { FiHome, FiFolder, FiSettings } from 'react-icons/fi';

const Sidebar = ({ isOpen }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <nav className="flex-1 px-4 flex flex-col gap-2">
        <NavLink to="/" className={({ isActive }) => `nav-link rounded-lg ${isActive ? 'active' : ''}`} end>
          <FiHome size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => `nav-link rounded-lg ${isActive ? 'active' : ''}`}>
          <FiFolder size={20} />
          <span>Projects</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `nav-link rounded-lg ${isActive ? 'active' : ''}`}>
          <FiSettings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
      
      <div className="p-4 mt-auto">
        <div className="glass-card p-4 rounded-xl text-center">
          <p className="text-sm font-medium mb-2 text-text-primary">DevTrack Pro</p>
          <p className="text-xs text-text-secondary mb-3">Upgrade for more features</p>
          <button className="btn btn-primary w-full text-sm py-1.5">Upgrade</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
