import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { loginAsync } from '../../store/slices/authSlice';
import { useTranslation } from 'react-i18next';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import { getItem } from '../../utils/storage';
import './LoginScreen.css';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const { login, isLoading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const loadRememberMeEmail = async () => {
      const rememberMeValue = await getItem('remember_me');
      if (rememberMeValue === 'true') {
        setRememberMe(true);
        const savedEmail = await getItem('remember_me_email');
        if (savedEmail) {
          setEmail(savedEmail);
        }
      }
    };
    loadRememberMeEmail();
  }, []);

  const performLogin = async () => {
    try {
      const result = await login(email, password, rememberMe);
      if (loginAsync.fulfilled.match(result)) {
        navigate('/');
      }
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin();
  };

  if (isLoading) {
    return <Loading fullScreen message={t('common.loading')} />;
  }

  return (
    <div className="login-screen">
      <div className="login-container">
        <h1 className="login-title">{t('auth.login')}</h1>
        
        <form onSubmit={handleLogin} className="login-form">
          <Input
            label={t('auth.email')}
            value={email}
            onChange={setEmail}
            type="email"
            placeholder={t('auth.email')}
            error={error}
          />
          
          <Input
            label={t('auth.password')}
            value={password}
            onChange={setPassword}
            type="password"
            placeholder={t('auth.password')}
          />
          
          <div className="login-remember">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              {t('auth.rememberMe')}
            </label>
          </div>
          
          {error && <div className="login-error">{error}</div>}
          
          <Button
            title={t('auth.login')}
            onPress={performLogin}
            variant="primary"
            loading={isLoading}
            disabled={!email || !password}
            className="login-button"
          />
        </form>
        
        <div className="login-footer">
          <button
            type="button"
            className="login-link"
            onClick={() => navigate('/register')}
          >
            {t('auth.dontHaveAccount')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;

