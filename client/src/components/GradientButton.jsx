import { Link } from "react-router-dom";

function GradientButton({
  children,
  onClick,
  to,
  type = "button",
  disabled,
  className = "",
}) {
  const classes = `inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white text-sm font-semibold px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100 ${className}`;

  if (to)
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}

export default GradientButton;
