/**
 * User Service API
 * Handles all user-related API calls
 * 
 * TODO (Ayoub):
 * 1. Implement register function
 * 2. Implement login function
 * 3. Implement logout function
 * 4. Implement get user profile function
 * 5. Implement update profile function
 * 6. Implement change password function
 */

import apiClient from './api';

export const userService = {
  // Register new user
  register: (userData) => {
    // TODO: POST /auth/register
    // return apiClient.post('/auth/register', userData);
  },

  // Login user
  login: (email, password) => {
    // TODO: POST /auth/login
    // return apiClient.post('/auth/login', { email, password });
  },

  // Logout user
  logout: () => {
    // TODO: POST /auth/logout
    // TODO: Clear localStorage/sessionStorage
    // return apiClient.post('/auth/logout');
  },

  // Get user profile
  getProfile: () => {
    // TODO: GET /users/profile
    // return apiClient.get('/users/profile');
  },

  // Update user profile
  updateProfile: (userData) => {
    // TODO: PUT /users/profile
    // return apiClient.put('/users/profile', userData);
  },

  // Change password
  changePassword: (oldPassword, newPassword) => {
    // TODO: POST /users/change-password
    // return apiClient.post('/users/change-password', { oldPassword, newPassword });
  },
};

export default userService;
