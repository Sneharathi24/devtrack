import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { projectApi } from '../services/api';
import StatsCard from '../components/StatsCard';
import ProjectCard from '../components/ProjectCard';
import { FiFolder, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeTasks: 0,
    completedTasks: 0,
    overdueTasks: 0
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await projectApi.getProjects();
        const allProjects = res.data;
        setProjects(allProjects.slice(0, 5)); // Recent 5
        
        let activeT = 0;
        let completedT = 0;
        let overdueT = 0;
        const now = new Date();

        allProjects.forEach(p => {
          if (p.tasks) {
            p.tasks.forEach(t => {
              if (t.status === 'done') completedT++;
              else {
                activeT++;
                if (t.dueDate && new Date(t.dueDate) < now) overdueT++;
              }
            });
          }
        });

        setStats({
          totalProjects: allProjects.length,
          activeTasks: activeT,
          completedTasks: completedT,
          overdueTasks: overdueT
        });
      } catch (err) {
        console.error('Error fetching dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const doughnutData = {
    labels: ['Active', 'Completed', 'On-Hold'],
    datasets: [{
      data: [
        projects.filter(p => p.status === 'active').length,
        projects.filter(p => p.status === 'completed').length,
        projects.filter(p => p.status === 'on-hold').length
      ],
      backgroundColor: ['#10b981', '#06b6d4', '#f59e0b'],
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  const barData = {
    labels: ['To Do', 'In Progress', 'Review', 'Done'],
    datasets: [{
      label: 'Tasks',
      data: [
        projects.reduce((acc, p) => acc + (p.tasks?.filter(t => t.status === 'todo').length || 0), 0),
        projects.reduce((acc, p) => acc + (p.tasks?.filter(t => t.status === 'in-progress').length || 0), 0),
        projects.reduce((acc, p) => acc + (p.tasks?.filter(t => t.status === 'review').length || 0), 0),
        projects.reduce((acc, p) => acc + (p.tasks?.filter(t => t.status === 'done').length || 0), 0)
      ],
      backgroundColor: '#6366f1',
      borderRadius: 4
    }]
  };

  const chartOptions = {
    plugins: {
      legend: { labels: { color: '#94a3b8' } }
    },
    scales: {
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
      y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-12 w-64 mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-32"></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-text-secondary mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Projects" value={stats.totalProjects} icon={FiFolder} color="#6366f1" trend="+2 this week" />
        <StatsCard title="Active Tasks" value={stats.activeTasks} icon={FiClock} color="#f59e0b" trend="14 in progress" />
        <StatsCard title="Completed Tasks" value={stats.completedTasks} icon={FiCheckCircle} color="#10b981" trend="+8% vs last week" />
        <StatsCard title="Overdue Tasks" value={stats.overdueTasks} icon={FiAlertCircle} color="#ef4444" trend={stats.overdueTasks > 0 ? 'Needs attention' : 'All good'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4 text-text-primary">Project Status</h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }, maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 text-text-primary">Task Overview</h3>
          <div className="h-64">
            <Bar data={barData} options={{ ...chartOptions, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Recent Projects</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map(project => (
            <ProjectCard key={project._id || project.id} project={project} />
          ))}
          {projects.length === 0 && (
            <p className="text-text-secondary col-span-full">No projects found. Create one to get started!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
