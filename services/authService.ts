import { User } from '@/types';
import { storageService } from './storageService';

const DUMMY_USER: User = {
  id: '1',
  name: 'Kalki Dang',
  email: 'kalki.dang@example.com',
};

export const authService = {
  login: async (email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email === 'kalki.dang@example.com' && password === 'Kalki@123') {
          const user = DUMMY_USER;
          storageService.setUser(user);
          storageService.setLoggedIn(true);
          resolve({ success: true, user });
        } else {
          resolve({ success: false, error: 'Invalid email or password' });
        }
      }, 500);
    });
  },

  signup: async (name: string, email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simple validation
        if (!name || !email || !password) {
          resolve({ success: false, error: 'All fields are required' });
          return;
        }

        if (password.length < 6) {
          resolve({ success: false, error: 'Password must be at least 6 characters' });
          return;
        }

        const user: User = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
        };

        storageService.setUser(user);
        storageService.setLoggedIn(true);
        resolve({ success: true, user });
      }, 500);
    });
  },

  logout: () => {
    storageService.setLoggedIn(false);
    storageService.setUser(null as any);
  },

  getCurrentUser: (): User | null => {
    if (storageService.isLoggedIn()) {
      return storageService.getUser();
    }
    return null;
  },

  isAuthenticated: (): boolean => {
    return storageService.isLoggedIn();
  },
};
