'use client';

import { useState, useEffect, useCallback } from 'react';
import { Book } from '@/types';
import { bookService } from '@/services/bookService';

export const useBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooks = () => {
      bookService.initializeDummyData();
      setBooks(bookService.getAllBooks());
      setLoading(false);
    };

    loadBooks();
  }, []);

  const addBook = useCallback(
    (book: Omit<Book, 'id' | 'dateAdded'>) => {
      const newBook = bookService.addBook(book);
      setBooks(bookService.getAllBooks());
      return newBook;
    },
    []
  );

  const updateBook = useCallback((id: string, updates: Partial<Omit<Book, 'id' | 'dateAdded'>>) => {
    bookService.updateBook(id, updates);
    setBooks(bookService.getAllBooks());
  }, []);

  const deleteBook = useCallback((id: string) => {
    bookService.deleteBook(id);
    setBooks(bookService.getAllBooks());
  }, []);

  const searchBooks = useCallback((query: string) => {
    if (!query) return bookService.getAllBooks();
    return bookService.searchBooks(query);
  }, []);

  const filterBooks = useCallback((status?: string, genre?: string) => {
    return bookService.filterBooks(status as any, genre);
  }, []);

  return {
    books,
    loading,
    addBook,
    updateBook,
    deleteBook,
    searchBooks,
    filterBooks,
  };
};
