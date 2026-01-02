import React from 'react';
import './ErrorMessage.css';
import Button from './Button';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="error-message">
      <div className="error-icon">⚠️</div>
      <p className="error-text">{message}</p>
      {onRetry && (
        <Button
          title="Retry"
          onPress={onRetry}
          variant="primary"
          className="error-retry-button"
        />
      )}
    </div>
  );
};

export default ErrorMessage;

