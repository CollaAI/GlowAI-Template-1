import type { User } from '../types';
import { storage } from './storageService';

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = storage.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    storage.setCurrentUser(user);
    return user;
  },

  register: async (name: string, email: string, password: string): Promise<User> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = storage.getUsers();
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
      throw new Error('Email already registered');
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    storage.saveUser(newUser);
    storage.setCurrentUser(newUser);
    
    return newUser;
  },

  logout: (): void => {
    storage.setCurrentUser(null);
  },

  getCurrentUser: (): User | null => {
    return storage.getCurrentUser();
  },

  updateProfile: async (userId: string, updates: Partial<User>): Promise<User> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = storage.getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    
    const updatedUser = {
      ...users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    storage.saveUser(updatedUser);
    
    // Update current user if it's the same user
    const currentUser = storage.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      storage.setCurrentUser(updatedUser);
    }
    
    return updatedUser;
  },
};