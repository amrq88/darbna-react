export const config = {
  apiUrl: process.env.REACT_APP_API_URL || 'https://darbnaapp.com/api/v1',
  apiTimeout: 5000,
  enableLogging: process.env.NODE_ENV === 'development',
};

