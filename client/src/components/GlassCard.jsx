function GlassCard({ children, className = "", hover = true }) {
  return (
    <div
      className={`glass rounded-[24px] shadow-lg p-6 ${hover ? "transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export default GlassCard;
