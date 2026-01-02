import React from 'react';
import './Input.css';

interface InputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  error?: string | null;
  icon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  readOnly?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
  icon,
  className = '',
  disabled = false,
  readOnly = false,
}) => {
  const inputClass = `input ${error ? 'input-error' : ''} ${disabled || readOnly ? 'input-disabled' : ''} ${className}`;

  return (
    <div className="input-container">
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          type={type}
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
        />
      </div>
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};

export default Input;

