import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-bg-primary">
      <div className="hidden lg:flex lg:w-1/2 relative bg-primary-gradient items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm z-10"></div>
        <div className="relative z-20 text-center px-12">
          <h1 className="text-5xl font-bold text-white mb-6">DevTrack</h1>
          <p className="text-xl text-white/90">Premium project management for modern development teams.</p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-2xl z-0 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-accent-color/20 rounded-full blur-3xl z-0 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-slide-up">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-text-primary mb-2">Welcome Back</h2>
            <p className="text-text-secondary">Sign in to your account to continue</p>
          </div>
          
          <form onSubmit={handleSubmit} className="glass-card p-8 shadow-xl">
            {error && (
              <div className="bg-error-color/10 border border-error-color/20 text-error-color px-4 py-3 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="form-group mb-6">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
            
            <p className="text-center mt-6 text-text-secondary text-sm">
              Don't have an account? <Link to="/register" className="text-primary-color font-medium hover:underline">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
