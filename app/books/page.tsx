'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { BookFormModal } from '@/components/BookFormModal';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { bookService } from '@/services/bookService';
import { Book } from '@/types';
import { useToast } from '@/contexts/ToastContext';
import { Plus, Edit2, Trash2, Star, ExternalLink } from 'lucide-react';

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | undefined>();
  const [bookToDelete, setBookToDelete] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [genres, setGenres] = useState<string[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    loadBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [searchQuery, books]);

  const loadBooks = () => {
    bookService.initializeDummyData();
    const allBooks = bookService.getAllBooks();
    setBooks(allBooks);
    setGenres(bookService.getAllGenres());
  };

  const filterBooks = () => {
    if (!searchQuery) {
      setFilteredBooks(books);
    } else {
      const results = bookService.searchBooks(searchQuery);
      setFilteredBooks(results);
    }
  };

  const handleAddBook = () => {
    setSelectedBook(undefined);
    setShowFormModal(true);
  };

  const handleEditBook = (book: Book) => {
    setSelectedBook(book);
    setShowFormModal(true);
  };

  const handleDeleteBook = (id: string) => {
    setBookToDelete(id);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (bookToDelete) {
      bookService.deleteBook(bookToDelete);
      loadBooks();
      addToast('Book deleted successfully!', 'success');
    }
    setShowDeleteDialog(false);
    setBookToDelete(null);
  };

  const handleSaveBook = (formData: Omit<Book, 'id' | 'dateAdded'>) => {
    if (selectedBook) {
      bookService.updateBook(selectedBook.id, formData);
    } else {
      bookService.addBook(formData);
    }
    loadBooks();
    setShowFormModal(false);
    setSelectedBook(undefined);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <ProtectedRoute>
      <main className="p-4 md:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-foreground">My Books</h1>
            <p className="text-muted-foreground mt-2">{books.length} books in your collection</p>
          </div>

          <button
            onClick={handleAddBook}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            Add Book
          </button>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <input
            type="text"
            placeholder="Search by title, author, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </motion.div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Cover Image */}
                <div className="relative h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
                  {book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-slate-400">No image</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-bold text-foreground line-clamp-2 mb-1">{book.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">{book.author}</p>
                  </div>

                  {/* Genre */}
                  <div className="flex gap-2 flex-wrap">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full border border-primary/20">
                      {book.genre}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${
                        book.status === 'Want To Read'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                          : book.status === 'Reading'
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800'
                            : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800'
                      }`}
                    >
                      {book.status}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                    {renderStars(book.rating)}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => handleEditBook(book)}
                      className="flex-1 flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg py-2 transition-colors font-medium text-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteBook(book.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg py-2 transition-colors font-medium text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <ExternalLink className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-foreground mb-2">No books found</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery ? 'Try a different search' : 'Start building your library by adding your first book!'}
            </p>
            {!searchQuery && (
              <button
                onClick={handleAddBook}
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add First Book
              </button>
            )}
          </motion.div>
        )}

        {/* Modals */}
        <BookFormModal
          isOpen={showFormModal}
          onClose={() => {
            setShowFormModal(false);
            setSelectedBook(undefined);
          }}
          onSave={handleSaveBook}
          book={selectedBook}
          genres={genres}
        />

        <ConfirmDialog
          isOpen={showDeleteDialog}
          title="Delete Book"
          message="Are you sure you want to delete this book? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          isDangerous
          onConfirm={confirmDelete}
          onCancel={() => {
            setShowDeleteDialog(false);
            setBookToDelete(null);
          }}
        />
      </main>
    </ProtectedRoute>
  );
}
