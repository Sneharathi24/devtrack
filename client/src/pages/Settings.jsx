import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FiUser, FiMail, FiSun, FiMoon, FiShield, FiBell } from 'react-icons/fi';

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account preferences and application settings.</p>
      </div>

      <div className="space-y-6">
        {/* Profile Section */}
        <section className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
            <FiUser className="text-primary-color" size={24} />
            <h2 className="text-xl font-semibold text-text-primary">Profile Information</h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-24 h-24 rounded-full bg-primary-gradient flex items-center justify-center text-white text-3xl font-bold shadow-lg shrink-0">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            
            <div className="flex-1 w-full space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Full Name</label>
                <div className="flex items-center bg-bg-input border border-border-color rounded-lg px-4 py-2.5">
                  <FiUser className="text-text-secondary mr-3" />
                  <span className="text-text-primary font-medium">{user?.name || 'Loading...'}</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Email Address</label>
                <div className="flex items-center bg-bg-input border border-border-color rounded-lg px-4 py-2.5">
                  <FiMail className="text-text-secondary mr-3" />
                  <span className="text-text-primary font-medium">{user?.email || 'Loading...'}</span>
                </div>
              </div>
              
              <div className="pt-2 flex gap-3">
                <button className="btn btn-secondary text-sm" disabled>Edit Profile (Coming Soon)</button>
                <button className="btn btn-secondary text-sm text-error-color border-error-color/30 hover:bg-error-color/10" disabled>Change Password</button>
              </div>
            </div>
          </div>
        </section>

        {/* Preferences Section */}
        <section className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
            <FiSun className="text-accent-color" size={24} />
            <h2 className="text-xl font-semibold text-text-primary">App Preferences</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-bg-input/50 rounded-xl border border-border-color hover:border-primary-color/50 transition-colors">
              <div>
                <h3 className="font-medium text-text-primary mb-1">Appearance</h3>
                <p className="text-sm text-text-secondary">Toggle between light and dark mode</p>
              </div>
              <button 
                onClick={toggleTheme}
                className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${theme === 'dark' ? 'bg-primary-color' : 'bg-border-color'}`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-8' : 'translate-x-1'}`}>
                  {theme === 'dark' ? <FiMoon className="absolute inset-0 m-auto text-primary-color w-3 h-3" /> : <FiSun className="absolute inset-0 m-auto text-yellow-500 w-3 h-3" />}
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-bg-input/50 rounded-xl border border-border-color opacity-70">
              <div>
                <h3 className="font-medium text-text-primary mb-1">Email Notifications</h3>
                <p className="text-sm text-text-secondary">Receive updates about your tasks and projects</p>
              </div>
              <button className="relative inline-flex h-7 w-14 items-center rounded-full bg-border-color cursor-not-allowed">
                <span className="inline-block h-5 w-5 transform rounded-full bg-white translate-x-1"></span>
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
            <FiShield className="text-success-color" size={24} />
            <h2 className="text-xl font-semibold text-text-primary">About DevTrack</h2>
          </div>
          
          <div className="text-text-secondary space-y-4 text-sm">
            <p>DevTrack is a premium project management tool designed for modern development teams. Build better software, faster.</p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-primary-color hover:underline">Terms of Service</a>
              <a href="#" className="text-primary-color hover:underline">Privacy Policy</a>
              <a href="#" className="text-primary-color hover:underline">Documentation</a>
            </div>
            <p className="pt-4 text-xs">Version 1.0.0 &copy; {new Date().getFullYear()} DevTrack Inc.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;
