import { useSelector } from 'react-redux';
import { useAppDispatch } from '../store/hooks';
import { loginAsync, registerAsync, logoutAsync, checkAutoLogin } from '../store/slices/authSlice';
import { RootState } from '../store';
import { LoginCredentials, RegisterData } from '../types/auth.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (email: string, password: string, rememberMe: boolean) => {
    return dispatch(loginAsync({ credentials: { email, password }, rememberMe }));
  };

  const register = async (data: RegisterData, rememberMe: boolean) => {
    return dispatch(registerAsync({ data, rememberMe }));
  };

  const logout = async () => {
    return dispatch(logoutAsync());
  };

  const checkAuth = async () => {
    return dispatch(checkAutoLogin());
  };

  return {
    ...auth,
    login,
    register,
    logout,
    checkAuth,
  };
};

