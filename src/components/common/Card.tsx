import React from 'react';
import './Card.css';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  padding?: number;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  onClick,
  padding = 16,
  className = '',
}) => {
  const cardClass = `card ${onClick ? 'card-clickable' : ''} ${className}`;
  const style = { padding: `${padding}px` };

  if (onClick) {
    return (
      <div className={cardClass} style={style} onClick={onClick} role="button" tabIndex={0}>
        {children}
      </div>
    );
  }

  return (
    <div className={cardClass} style={style}>
      {children}
    </div>
  );
};

export default Card;

