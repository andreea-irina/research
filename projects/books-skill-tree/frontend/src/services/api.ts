import axios from 'axios';
import { Book, Goal, LearningPlan } from '../types';

const API_BASE_URL = '/api';

export const api = {
  books: {
    upload: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);

      const response = await axios.post(`${API_BASE_URL}/books/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    },

    getAll: async (): Promise<{ books: Book[] }> => {
      const response = await axios.get(`${API_BASE_URL}/books`);
      return response.data;
    },

    delete: async (id: number) => {
      const response = await axios.delete(`${API_BASE_URL}/books/${id}`);
      return response.data;
    }
  },

  goals: {
    set: async (goals: string[]): Promise<{ goals: Goal[] }> => {
      const response = await axios.post(`${API_BASE_URL}/goals`, { goals });
      return response.data;
    },

    get: async (): Promise<{ goals: Goal[] }> => {
      const response = await axios.get(`${API_BASE_URL}/goals`);
      return response.data;
    }
  },

  learningPlans: {
    generate: async (): Promise<{ learningPlan: LearningPlan }> => {
      const response = await axios.post(`${API_BASE_URL}/learning-plans/generate`);
      return response.data;
    },

    getLatest: async (): Promise<{ learningPlan: LearningPlan }> => {
      const response = await axios.get(`${API_BASE_URL}/learning-plans/latest`);
      return response.data;
    },

    getAll: async (): Promise<{ learningPlans: LearningPlan[] }> => {
      const response = await axios.get(`${API_BASE_URL}/learning-plans`);
      return response.data;
    }
  }
};
