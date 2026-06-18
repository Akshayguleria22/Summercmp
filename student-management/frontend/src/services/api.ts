import axios from 'axios';
import { Student, StudentRequest } from '../types/student';

const API_BASE_URL = 'http://localhost:8080/api/students';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const studentApi = {
    getAll: async (): Promise<Student[]> => {
        const response = await apiClient.get('');
        return response.data;
    },
    
    getById: async (id: number): Promise<Student> => {
        const response = await apiClient.get(`/${id}`);
        return response.data;
    },
    
    search: async (query: string): Promise<Student[]> => {
        const response = await apiClient.get(`/search?query=${query}`);
        return response.data;
    },
    
    create: async (student: StudentRequest): Promise<Student> => {
        const response = await apiClient.post('', student);
        return response.data;
    },
    
    update: async (id: number, student: StudentRequest): Promise<Student> => {
        const response = await apiClient.put(`/${id}`, student);
        return response.data;
    },
    
    delete: async (id: number): Promise<void> => {
        await apiClient.delete(`/${id}`);
    }
};

export default apiClient;
