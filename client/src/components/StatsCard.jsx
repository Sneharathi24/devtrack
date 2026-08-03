const StatsCard = ({ title, value, icon: Icon, trend, color }) => {
  const isPositive = trend?.startsWith('+');
  
  return (
    <div className="glass-card p-6 animate-fade-in flex flex-col relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity group-hover:scale-110 duration-300">
        <Icon size={80} style={{ color }} />
      </div>
      
      <div className="flex items-center gap-4 mb-4">
        <div 
          className="p-3 rounded-xl flex items-center justify-center z-10"
          style={{ backgroundColor: `${color}20`, color }}
        >
          <Icon size={24} />
        </div>
        <h3 className="text-text-secondary font-medium z-10">{title}</h3>
      </div>
      
      <div className="z-10 flex items-baseline gap-2">
        <h2 className="text-4xl font-bold text-text-primary">{value}</h2>
        {trend && (
          <span className={`text-sm font-medium ${isPositive ? 'text-success-color' : 'text-error-color'}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
