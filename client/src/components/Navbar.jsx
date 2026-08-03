import { FiSearch, FiSun, FiMoon, FiMenu, FiLogOut } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="navbar">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 text-text-secondary hover:text-text-primary" onClick={toggleSidebar}>
          <FiMenu size={24} />
        </button>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1 className="text-2xl font-bold text-gradient">DevTrack</h1>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="form-control pl-10 bg-bg-glass w-64"
          />
        </div>

        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-bg-glass transition-colors"
          style={{ animation: 'spin 0.5s ease' }}
        >
          {theme === 'dark' ? <FiSun size={20} className="text-accent-color" /> : <FiMoon size={20} className="text-primary-color" />}
        </button>

        <div className="relative">
          <div 
            className="avatar"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 glass-card py-2 z-50 animate-slide-up">
              <div className="px-4 py-2 border-b border-border-color">
                <p className="font-semibold text-text-primary">{user?.name}</p>
                <p className="text-sm text-text-secondary truncate">{user?.email}</p>
              </div>
              <button 
                onClick={logout}
                className="w-full text-left px-4 py-2 text-error-color hover:bg-bg-glass flex items-center gap-2 mt-1 transition-colors"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
