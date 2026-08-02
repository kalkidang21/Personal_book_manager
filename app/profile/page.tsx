'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { bookService } from '@/services/bookService';
import { useToast } from '@/contexts/ToastContext';
import { User as UserIcon, Mail, BookOpen, BookMarked, TrendingUp, Edit } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    readingGoal: user?.readingGoal || 12,
    favouriteGenre: user?.favouriteGenre || 'Self-Help',
  });

  const stats = bookService.getDashboardStats();
  const bookStats = bookService.getBookStats();

  const handleSaveProfile = () => {
    // Update user with form data
    const updatedUser = {
      ...user!,
      readingGoal: formData.readingGoal,
      favouriteGenre: formData.favouriteGenre,
    };

    addToast('Profile updated successfully!', 'success');
    setIsEditing(false);
  };

  const completionPercentage = formData.readingGoal > 0 ? (stats.completed / formData.readingGoal) * 100 : 0;

  return (
    <ProtectedRoute>
      <main className="p-4 md:p-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold text-foreground">My Profile</h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg transition-colors font-semibold"
            >
              <Edit className="w-5 h-5" />
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 text-center">
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center">
                <UserIcon className="w-12 h-12 text-white" />
              </div>

              {/* User Info */}
              <h2 className="text-2xl font-bold text-foreground mb-1">{user?.name}</h2>
              <div className="flex items-center justify-center gap-2 text-muted-foreground mb-6">
                <Mail className="w-4 h-4" />
                <p className="text-sm">{user?.email}</p>
              </div>

              {/* Stats Grid */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-1">Books Read</p>
                  <p className="text-3xl font-bold text-primary">{stats.completed}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-1">Total Books</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalBooks}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Edit Form / Profile Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-foreground mb-6">Profile Details</h3>

              {isEditing ? (
                // Edit Form
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Reading Goal (books per year)</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.readingGoal}
                      onChange={(e) => setFormData({ ...formData, readingGoal: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Favourite Genre</label>
                    <input
                      type="text"
                      value={formData.favouriteGenre}
                      onChange={(e) => setFormData({ ...formData, favouriteGenre: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div className="flex gap-3 justify-end">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-foreground hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveProfile}
                      className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-semibold"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                // Display Info
                <div className="space-y-6">
                  {/* Reading Goal Progress */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        <p className="font-semibold text-foreground">Reading Goal</p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {stats.completed} / {formData.readingGoal} books
                      </p>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(completionPercentage, 100)}%` }}
                        transition={{ duration: 1 }}
                        className="bg-gradient-to-r from-primary to-primary/70 h-full rounded-full"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{Math.round(completionPercentage)}% complete</p>
                  </div>

                  {/* Favourite Genre */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookMarked className="w-5 h-5 text-primary" />
                      <p className="font-semibold text-foreground">Favourite Genre</p>
                    </div>
                    <p className="text-foreground">{formData.favouriteGenre}</p>
                  </div>

                  {/* Reading Statistics */}
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <h4 className="font-semibold text-foreground mb-4">Reading Statistics</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Total Books</p>
                        <p className="text-2xl font-bold text-foreground">{stats.totalBooks}</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Completed</p>
                        <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Reading</p>
                        <p className="text-2xl font-bold text-purple-600">{stats.reading}</p>
                      </div>
                      <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Want to Read</p>
                        <p className="text-2xl font-bold text-amber-600">{stats.wantToRead}</p>
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Favourite Authors</p>
                        <p className="text-2xl font-bold text-foreground">{stats.favouriteAuthors.length}</p>
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Genres</p>
                        <p className="text-2xl font-bold text-foreground">{Object.keys(bookStats.byGenre).length}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
