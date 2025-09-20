// Mock API utilities for VIKSIT KANPUR UI demonstration
// This file provides mock functions to simulate backend interactions

export interface User {
  id: string;
  name: string;
  email: string;
  phone_number: string;
  aadhar: string;
  address?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Problem {
  id: string;
  user_id: string;
  problem_categories: string[];
  others_text?: string;
  latitude: number;
  longitude: number;
  status: 'pending' | 'in-progress' | 'completed' | 'not completed';
  created_at: string;
  updated_at: string;
  user_image_status?: 'image_available';
  admin_image_status?: 'image_available';
  user_name?: string;
  user_email?: string;
}

// Mock API functions for UI demonstration
export const mockApi = {
  // Simulate login with delay
  login: async (credentials: { email: string; password: string }) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return Promise.resolve({ success: true, user: null });
  },

  // Simulate registration with delay
  register: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return Promise.resolve({ success: true, user: null });
  },

  // Simulate problem submission with delay
  submitProblem: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return Promise.resolve({ success: true, problem: null });
  }
};

// Note: This is a UI-only project for demonstration purposes
// In a real implementation, replace these with actual API calls