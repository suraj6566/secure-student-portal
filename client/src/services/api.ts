import axios from 'axios';
import type { EncryptedPayload } from '../types/student';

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
