import axios from 'axios';
import type { EncryptedPayload } from '../types/student';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: {
    email: string;
    role: 'admin' | 'student';
  };
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const registerStudent = async (encryptedData: string) => {
  const response = await api.post('/register', { encryptedData });
  return response.data;
};

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>('/login', credentials);
  return response.data;
};

export const getStudents = async (): Promise<EncryptedPayload[]> => {
  const response = await api.get<EncryptedPayload[]>('/students');
  return response.data;
};

export const updateStudent = async (id: string, encryptedData: string) => {
  const response = await api.put(`/student/${id}`, { encryptedData });
  return response.data;
};

export const deleteStudent = async (id: string) => {
  const response = await api.delete(`/student/${id}`);
  return response.data;
};

export default api;
