import api from './api';

export interface LoginData {
  email: string;
  password: string;
  role: 'patient' | 'doctor' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  access_token?: string;
  user?: {
    id: string;
    email: string;
    role: string;
    name: string;
  };
}

export const loginUser = async (loginData: LoginData): Promise<AuthResponse> => {
  try {
    let endpoint = '';
    switch (loginData.role) {
      case 'patient':
        endpoint = '/patients/login';
        break;
      case 'doctor':
        endpoint = '/doctors/login';
        break;
      case 'admin':
        endpoint = '/admin/login';
        break;
      default:
        throw new Error('Invalid role');
    }

    const response = await api.post(
      endpoint,
      {
        email: loginData.email,
        password: loginData.password
      }
    );
    
    const data = response.data;
    
    // Store token if available
    if (data.access_token) {
      localStorage.setItem('authToken', data.access_token);
      localStorage.setItem('userRole', loginData.role);
      if (data.user) {
        localStorage.setItem('userData', JSON.stringify(data.user));
      }
    }
    
    return data;
    
  } catch (error: any) {
    console.error('Login error:', error);
    
    if (error.response) {
      throw new Error(error.response.data.message || 'Login failed');
    } else if (error.request) {
      throw new Error('No response from server. Please check your connection.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
};



export const logoutUser = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userData');
  window.location.href = '/login';
};