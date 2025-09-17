export interface PatientData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  gender: 'male' | 'female' | 'other';
  status: 'active' | 'inactive';
  photo?: File | null;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}