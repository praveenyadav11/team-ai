import { useEffect, useState, useRef } from "react";
import GlassCard from "./GlassCard";

function StatCard({ label, value, suffix = "" }) {
  const [display, setDisplay] = useState(0);
  const frame = useRef();

  useEffect(() => {
    const start = performance.now();
    const duration = 800;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [value]);

  return (
    <GlassCard className="text-center">
      <p className="text-3xl font-bold bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
        {display}
        {suffix}
      </p>
      <p className="text-xs font-medium text-gray-500 mt-1 uppercase tracking-wide">
        {label}
      </p>
    </GlassCard>
  );
}

export default StatCard;
