'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard } from '@/components/StatCard';
import { bookService } from '@/services/bookService';
import { DashboardStats } from '@/types';
import { BookOpen, BookMarked, CheckCircle, Bookmark, Users, Plus } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalBooks: 0,
    wantToRead: 0,
    reading: 0,
    completed: 0,
    favouriteAuthors: [],
  });

  useEffect(() => {
    bookService.initializeDummyData();
    setStats(bookService.getDashboardStats());

    const handleStorageChange = () => {
      setStats(bookService.getDashboardStats());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <ProtectedRoute>
      <main className="p-4 md:p-8">
        {/* Welcome Section */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user?.name}! 👋</h1>
            <p className="text-muted-foreground">Here&apos;s your reading journey at a glance.</p>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Books"
            value={stats.totalBooks}
            icon={BookOpen}
            gradient="from-blue-500 to-blue-600"
            delay={0}
          />
          <StatCard
            title="Want To Read"
            value={stats.wantToRead}
            icon={Bookmark}
            gradient="from-amber-500 to-amber-600"
            delay={0.1}
          />
          <StatCard
            title="Currently Reading"
            value={stats.reading}
            icon={BookMarked}
            gradient="from-purple-500 to-purple-600"
            delay={0.2}
          />
          <StatCard
            title="Completed"
            value={stats.completed}
            icon={CheckCircle}
            gradient="from-green-500 to-green-600"
            delay={0.3}
          />
        </div>

        {/* Favourite Authors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Favourite Authors</h2>
          </div>

          {stats.favouriteAuthors.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {stats.favouriteAuthors.map((author, index) => (
                <motion.div
                  key={author}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg px-4 py-2"
                >
                  <p className="text-foreground font-medium">{author}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No books added yet. Start building your library!</p>
          )}
        </motion.div>

        {/* Quick Add Book */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <Link href="/books">
            <button className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
              <Plus className="w-6 h-6" />
              Add New Book
            </button>
          </Link>
        </motion.div>
      </main>
    </ProtectedRoute>
  );
}
