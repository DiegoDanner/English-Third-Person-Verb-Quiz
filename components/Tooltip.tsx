import React from 'react';

interface TooltipProps {
  content: string;
  top: number;
  left: number;
}

const Tooltip: React.FC<TooltipProps> = ({ content, top, left }) => {
  const style: React.CSSProperties = {
    top: `${top}px`,
    left: `${left}px`,
    transform: 'translateX(-50%)',
    position: 'fixed',
    zIndex: 50,
  };

  return (
    <div
      style={style}
      className="px-3 py-2 text-sm font-medium text-slate-100 bg-slate-950 rounded-lg shadow-sm opacity-90 animate-fade-in"
      role="tooltip"
    >
      {content}
    </div>
  );
};

export default Tooltip;