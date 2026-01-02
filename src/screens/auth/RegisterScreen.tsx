import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { registerAsync } from '../../store/slices/authSlice';
import { useTranslation } from 'react-i18next';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import { RegisterData } from '../../types/auth.types';
import './RegisterScreen.css';

const RegisterScreen: React.FC = () => {
  const [formData, setFormData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone_number: '',
    nationality: '',
    gender: '',
    country: '',
    city: '',
    consent_given: false,
  });
  const [rememberMe, setRememberMe] = useState(false);
  const { register, isLoading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (field: keyof RegisterData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const performRegister = async () => {
    if (formData.password !== formData.password_confirmation) {
      alert('Passwords do not match');
      return;
    }
    if (!formData.consent_given) {
      alert('Please agree to the terms and conditions');
      return;
    }
    try {
      const result = await register(formData, rememberMe);
      if (registerAsync.fulfilled.match(result)) {
        navigate('/');
      }
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await performRegister();
  };

  if (isLoading) {
    return <Loading fullScreen message={t('common.loading')} />;
  }

  return (
    <div className="register-screen">
      <div className="register-container">
        <h1 className="register-title">{t('auth.register')}</h1>
        
        <form onSubmit={handleSubmit} className="register-form">
          <Input
            label={t('auth.name')}
            value={formData.name}
            onChange={(value) => handleChange('name', value)}
            placeholder={t('auth.name')}
            error={error}
          />
          
          <Input
            label={t('auth.email')}
            value={formData.email}
            onChange={(value) => handleChange('email', value)}
            type="email"
            placeholder={t('auth.email')}
          />
          
          <Input
            label={t('auth.password')}
            value={formData.password}
            onChange={(value) => handleChange('password', value)}
            type="password"
            placeholder={t('auth.password')}
          />
          
          <Input
            label={t('auth.confirmPassword')}
            value={formData.password_confirmation}
            onChange={(value) => handleChange('password_confirmation', value)}
            type="password"
            placeholder={t('auth.confirmPassword')}
          />
          
          <Input
            label={t('auth.phoneNumber')}
            value={formData.phone_number || ''}
            onChange={(value) => handleChange('phone_number', value)}
            type="tel"
            placeholder={t('auth.phoneNumber')}
          />
          
          <div className="register-consent">
            <label>
              <input
                type="checkbox"
                checked={formData.consent_given}
                onChange={(e) => handleChange('consent_given', e.target.checked)}
              />
              {t('auth.consentGiven')}
            </label>
          </div>
          
          <div className="register-remember">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              {t('auth.rememberMe')}
            </label>
          </div>
          
          {error && <div className="register-error">{error}</div>}
          
          <Button
            title={t('auth.register')}
            onPress={performRegister}
            variant="primary"
            loading={isLoading}
            disabled={!formData.name || !formData.email || !formData.password || !formData.consent_given}
            className="register-button"
          />
        </form>
        
        <div className="register-footer">
          <button
            type="button"
            className="register-link"
            onClick={() => navigate('/login')}
          >
            {t('auth.alreadyHaveAccount')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;

