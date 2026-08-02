export type ReadingStatus = 'Want To Read' | 'Reading' | 'Completed';

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  tags: string[];
  status: ReadingStatus;
  rating: number; // 0-5
  notes: string;
  coverImage: string;
  dateAdded: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  readingGoal?: number;
  favouriteGenre?: string;
}

export interface DashboardStats {
  totalBooks: number;
  wantToRead: number;
  reading: number;
  completed: number;
  favouriteAuthors: string[];
}

export interface BookStats {
  byStatus: Record<ReadingStatus, number>;
  byGenre: Record<string, number>;
  totalBooks: number;
}
