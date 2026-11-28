import React from 'react';

const SpotlightCard = ({
  as: Component = 'div',
  className = '',
  children,
  ...rest
}) => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </Component>
  );
};

export default SpotlightCard;
