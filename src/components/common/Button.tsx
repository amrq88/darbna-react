import React from 'react';
import './Button.css';

interface ButtonProps {
  title: string;
  onPress: () => void | Promise<void>;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  className = '',
}) => {
  const buttonClass = `btn btn-${variant} ${disabled || loading ? 'btn-disabled' : ''} ${className}`;

  const handleClick = async () => {
    if (!disabled && !loading) {
      await onPress();
    }
  };

  return (
    <button
      className={buttonClass}
      onClick={handleClick}
      disabled={disabled || loading}
      type="button"
    >
      {loading ? (
        <span className="btn-loading">Loading...</span>
      ) : (
        <>
          {icon && <span className="btn-icon">{icon}</span>}
          <span>{title}</span>
        </>
      )}
    </button>
  );
};

export default Button;

