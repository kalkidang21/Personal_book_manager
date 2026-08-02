'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { bookService } from '@/services/bookService';
import { BookStats } from '@/types';
import { BarChart3 } from 'lucide-react';

const COLORS = {
  'Want To Read': '#f59e0b',
  'Reading': '#a855f7',
  'Completed': '#10b981',
};

const GENRE_COLORS = ['#3b82f6', '#ef4444', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f97316'];

export default function AnalyticsPage() {
  const [stats, setStats] = useState<BookStats>({
    byStatus: {
      'Want To Read': 0,
      'Reading': 0,
      'Completed': 0,
    },
    byGenre: {},
    totalBooks: 0,
  });

  useEffect(() => {
    const loadStats = () => {
      const newStats = bookService.getBookStats();
      setStats(newStats);
    };

    loadStats();

    const handleStorageChange = () => {
      loadStats();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const statusData = [
    { name: 'Want To Read', value: stats.byStatus['Want To Read'] },
    { name: 'Reading', value: stats.byStatus['Reading'] },
    { name: 'Completed', value: stats.byStatus['Completed'] },
  ].filter((item) => item.value > 0);

  const genreData = Object.entries(stats.byGenre)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  return (
    <ProtectedRoute>
      <main className="p-4 md:p-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-3 mb-8">
            <BarChart3 className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Your Reading Analytics</h1>
          </div>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Books by Status - Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">Books by Status</h2>

            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `${value} books`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-muted-foreground">
                No data available yet
              </div>
            )}
          </motion.div>

          {/* Books by Genre - Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">Books by Genre</h2>

            {genreData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={genreData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fill: '#6b7280' }} />
                  <YAxis tick={{ fill: '#6b7280' }} />
                  <Tooltip cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                    {genreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={GENRE_COLORS[index % GENRE_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-muted-foreground">
                No data available yet
              </div>
            )}
          </motion.div>
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold text-foreground mb-6">Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-muted-foreground text-sm mb-2">Total Books</p>
              <p className="text-3xl font-bold text-foreground">{stats.totalBooks}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Total Genres</p>
              <p className="text-3xl font-bold text-foreground">{Object.keys(stats.byGenre).length}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Completion Rate</p>
              <p className="text-3xl font-bold text-foreground">
                {stats.totalBooks > 0 ? Math.round((stats.byStatus['Completed'] / stats.totalBooks) * 100) : 0}%
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Currently Reading</p>
              <p className="text-3xl font-bold text-foreground">{stats.byStatus['Reading']}</p>
            </div>
          </div>
        </motion.div>
      </main>
    </ProtectedRoute>
  );
}
