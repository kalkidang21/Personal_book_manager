'use client';

import { Book, User } from '@/types';

const STORAGE_KEYS = {
  user: 'bookManager_user',
  books: 'bookManager_books',
  isLoggedIn: 'bookManager_isLoggedIn',
  theme: 'bookManager_theme',
  settings: 'bookManager_settings',
};

export const storageService = {
  // User Management
  setUser: (user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    }
  },

  getUser: (): User | null => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(STORAGE_KEYS.user);
    return user ? JSON.parse(user) : null;
  },

  // Authentication
  setLoggedIn: (isLoggedIn: boolean) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.isLoggedIn, JSON.stringify(isLoggedIn));
    }
  },

  isLoggedIn: (): boolean => {
    if (typeof window === 'undefined') return false;
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.isLoggedIn) || 'false');
  },

  // Books Management
  setBooks: (books: Book[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(books));
    }
  },

  getBooks: (): Book[] => {
    if (typeof window === 'undefined') return [];
    const books = localStorage.getItem(STORAGE_KEYS.books);
    return books ? JSON.parse(books) : [];
  },

  addBook: (book: Book) => {
    const books = storageService.getBooks();
    books.push(book);
    storageService.setBooks(books);
  },

  updateBook: (id: string, updates: Partial<Book>) => {
    const books = storageService.getBooks();
    const index = books.findIndex((b) => b.id === id);
    if (index !== -1) {
      books[index] = { ...books[index], ...updates };
      storageService.setBooks(books);
    }
  },

  deleteBook: (id: string) => {
    const books = storageService.getBooks();
    storageService.setBooks(books.filter((b) => b.id !== id));
  },

  // Theme
  setTheme: (theme: 'light' | 'dark') => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    }
  },

  getTheme: (): 'light' | 'dark' => {
    if (typeof window === 'undefined') return 'light';
    return (localStorage.getItem(STORAGE_KEYS.theme) as 'light' | 'dark') || 'light';
  },

  // Settings
  setSettings: (settings: Record<string, any>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    }
  },

  getSettings: () => {
    if (typeof window === 'undefined') return {};
    const settings = localStorage.getItem(STORAGE_KEYS.settings);
    return settings ? JSON.parse(settings) : {};
  },

  // Export/Import
  exportData: () => {
    const data = {
      user: storageService.getUser(),
      books: storageService.getBooks(),
      settings: storageService.getSettings(),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  },

  importData: (jsonData: string) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.user) storageService.setUser(data.user);
      if (data.books) storageService.setBooks(data.books);
      if (data.settings) storageService.setSettings(data.settings);
      return true;
    } catch {
      return false;
    }
  },

  // Clear
  clearAll: () => {
    if (typeof window !== 'undefined') {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });
    }
  },
};
