import { Book, ReadingStatus, DashboardStats, BookStats } from '@/types';
import { storageService } from './storageService';

const DUMMY_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    tags: ['productivity', 'habits', 'personal-growth'],
    status: 'Completed',
    rating: 5,
    notes: 'Amazing book on building good habits and breaking bad ones.',
    coverImage: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Deep Work',
    author: 'Cal Newport',
    genre: 'Productivity',
    tags: ['focus', 'productivity', 'career'],
    status: 'Completed',
    rating: 4.5,
    notes: 'Great insights on how to do meaningful work.',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Technology',
    tags: ['programming', 'coding', 'best-practices'],
    status: 'Reading',
    rating: 4,
    notes: 'Essential reading for every programmer.',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'The Pragmatic Programmer',
    author: 'David Thomas, Andrew Hunt',
    genre: 'Technology',
    tags: ['programming', 'career', 'software-development'],
    status: 'Reading',
    rating: 4.5,
    notes: 'Practical advice for improving coding skills.',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    genre: 'Finance',
    tags: ['finance', 'psychology', 'money'],
    status: 'Completed',
    rating: 5,
    notes: 'Brilliant perspective on money and investing.',
    coverImage: 'https://images.unsplash.com/photo-1585521922653-e40ae56e36b3?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: 'Rich Dad Poor Dad',
    author: 'Robert T. Kiyosaki',
    genre: 'Finance',
    tags: ['finance', 'investing', 'wealth'],
    status: 'Want To Read',
    rating: 4,
    notes: 'Popular book on financial education.',
    coverImage: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '7',
    title: 'Ikigai',
    author: 'Héctor García',
    genre: 'Self-Help',
    tags: ['philosophy', 'lifestyle', 'japanese-culture'],
    status: 'Want To Read',
    rating: 4,
    notes: 'Exploring Japanese concept of purpose.',
    coverImage: 'https://images.unsplash.com/photo-1547483528-cf3f9a77b5c5?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '8',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    tags: ['fiction', 'adventure', 'philosophy'],
    status: 'Completed',
    rating: 5,
    notes: 'A timeless classic about following dreams.',
    coverImage: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '9',
    title: 'Harry Potter and the Philosopher\'s Stone',
    author: 'J.K. Rowling',
    genre: 'Fantasy',
    tags: ['fantasy', 'fiction', 'magic'],
    status: 'Completed',
    rating: 5,
    notes: 'Where it all began - a magical journey.',
    coverImage: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '10',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    tags: ['fantasy', 'adventure', 'fiction'],
    status: 'Reading',
    rating: 4.5,
    notes: 'An epic adventure in Middle-earth.',
    coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '11',
    title: 'Think Like a Monk',
    author: 'Jay Shetty',
    genre: 'Self-Help',
    tags: ['mindfulness', 'meditation', 'philosophy'],
    status: 'Want To Read',
    rating: 4,
    notes: 'Learn to think like a monk for peace and clarity.',
    coverImage: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '12',
    title: 'Can\'t Hurt Me',
    author: 'David Goggins',
    genre: 'Biography',
    tags: ['biography', 'motivation', 'self-improvement'],
    status: 'Reading',
    rating: 4.5,
    notes: 'Inspiring story of overcoming obstacles.',
    coverImage: 'https://images.unsplash.com/photo-1541537218570-acb6e75fb86c?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '13',
    title: 'Zero to One',
    author: 'Peter Thiel',
    genre: 'Business',
    tags: ['startup', 'innovation', 'entrepreneurship'],
    status: 'Want To Read',
    rating: 4,
    notes: 'Insights on startups and innovation.',
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '14',
    title: 'The Lean Startup',
    author: 'Eric Ries',
    genre: 'Business',
    tags: ['startup', 'entrepreneurship', 'lean'],
    status: 'Completed',
    rating: 4.5,
    notes: 'Revolutionary approach to building startups.',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '15',
    title: 'The 7 Habits of Highly Effective People',
    author: 'Stephen R. Covey',
    genre: 'Self-Help',
    tags: ['productivity', 'personal-development', 'habits'],
    status: 'Completed',
    rating: 4.5,
    notes: 'Timeless principles for personal effectiveness.',
    coverImage: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=600&fit=crop',
    dateAdded: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const bookService = {
  // Initialize dummy data on first launch
  initializeDummyData: () => {
    const existingBooks = storageService.getBooks();
    if (existingBooks.length === 0) {
      storageService.setBooks(DUMMY_BOOKS);
    }
  },

  // Get all books
  getAllBooks: (): Book[] => {
    return storageService.getBooks();
  },

  // Get book by ID
  getBookById: (id: string): Book | undefined => {
    return bookService.getAllBooks().find((b) => b.id === id);
  },

  // Add book
  addBook: (book: Omit<Book, 'id' | 'dateAdded'>): Book => {
    const newBook: Book = {
      ...book,
      id: Math.random().toString(36).substr(2, 9),
      dateAdded: new Date().toISOString(),
    };
    storageService.addBook(newBook);
    return newBook;
  },

  // Update book
  updateBook: (id: string, updates: Partial<Omit<Book, 'id' | 'dateAdded'>>) => {
    storageService.updateBook(id, updates);
  },

  // Delete book
  deleteBook: (id: string) => {
    storageService.deleteBook(id);
  },

  // Get dashboard stats
  getDashboardStats: (): DashboardStats => {
    const books = bookService.getAllBooks();
    const stats: DashboardStats = {
      totalBooks: books.length,
      wantToRead: books.filter((b) => b.status === 'Want To Read').length,
      reading: books.filter((b) => b.status === 'Reading').length,
      completed: books.filter((b) => b.status === 'Completed').length,
      favouriteAuthors: [],
    };

    // Get top 5 authors
    const authorCounts = books.reduce(
      (acc, book) => {
        acc[book.author] = (acc[book.author] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    stats.favouriteAuthors = Object.entries(authorCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([author]) => author);

    return stats;
  },

  // Get book stats
  getBookStats: (): BookStats => {
    const books = bookService.getAllBooks();

    const byStatus: Record<ReadingStatus, number> = {
      'Want To Read': 0,
      'Reading': 0,
      'Completed': 0,
    };

    const byGenre: Record<string, number> = {};

    books.forEach((book) => {
      byStatus[book.status]++;
      byGenre[book.genre] = (byGenre[book.genre] || 0) + 1;
    });

    return {
      byStatus,
      byGenre,
      totalBooks: books.length,
    };
  },

  // Search books
  searchBooks: (query: string): Book[] => {
    const books = bookService.getAllBooks();
    const lower = query.toLowerCase();

    return books.filter((book) => {
      return (
        book.title.toLowerCase().includes(lower) ||
        book.author.toLowerCase().includes(lower) ||
        book.tags.some((tag) => tag.toLowerCase().includes(lower))
      );
    });
  },

  // Filter books
  filterBooks: (status?: ReadingStatus, genre?: string): Book[] => {
    let books = bookService.getAllBooks();

    if (status) {
      books = books.filter((b) => b.status === status);
    }

    if (genre) {
      books = books.filter((b) => b.genre === genre);
    }

    return books;
  },

  // Get all genres
  getAllGenres: (): string[] => {
    const genres = new Set(bookService.getAllBooks().map((b) => b.genre));
    return Array.from(genres).sort();
  },

  // Get recently added books
  getRecentlyAddedBooks: (limit: number = 5): Book[] => {
    return bookService
      .getAllBooks()
      .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
      .slice(0, limit);
  },
};
