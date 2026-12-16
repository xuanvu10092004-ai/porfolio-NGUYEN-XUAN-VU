import React from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onPointerMove,
  ...rest
}) => {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }
    if (onPointerMove) {
      onPointerMove(e);
    }
  };

  return (
    <div
      className={`spotlight-card ${className}`}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </div>
  );
};
