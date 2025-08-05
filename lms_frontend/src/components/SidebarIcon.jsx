import React from "react";


function SidebarIcon({
  icon: Icon,
  size = 20,
  color = 'currentColor',
  strokeWidth = 2,
  className = '',
  title = '',
  badge = null, // optional badge count
}) {
  return (
    <div className="relative group">
      <Icon
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        className={`transition-transform duration-200 ease-in-out group-hover:scale-110 ${className}`}
        aria-label={title}
      />

      {/* Tooltip (only on collapsed sidebar ideally) */}
      {title && (
        <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10 pointer-events-none">
          {title}
        </span>
      )}

      {/* Badge (e.g., count) */}
      {badge !== null && (
        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">
          {badge}
        </span>
      )}
    </div>
  );
}

export default SidebarIcon;
