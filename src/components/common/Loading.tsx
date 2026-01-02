import React from 'react';
import './Loading.css';

interface LoadingProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
}

const Loading: React.FC<LoadingProps> = ({
  size = 'large',
  color = '#0066FF',
  message,
  fullScreen = false,
}) => {
  const spinnerClass = `spinner spinner-${size}`;
  const containerClass = fullScreen ? 'loading-fullscreen' : 'loading-container';

  return (
    <div className={containerClass}>
      <div className={spinnerClass} style={{ borderTopColor: color }}></div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

export default Loading;

