const Loader = () => {
  return (
    <div className="fixed inset-0 bg-bg-primary z-50 flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-border-color border-t-primary-color rounded-full animate-spin mb-4"></div>
      <h2 className="text-2xl font-bold text-gradient animate-pulse">DevTrack</h2>
    </div>
  );
};

export default Loader;
