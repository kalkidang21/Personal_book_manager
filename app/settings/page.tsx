'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { storageService } from '@/services/storageService';
import { useToast } from '@/contexts/ToastContext';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Sun, Moon, Download, Upload, RotateCcw, Trash2, Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>(storageService.getTheme());
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addToast } = useToast();

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    storageService.setTheme(newTheme);

    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    addToast(`Theme changed to ${newTheme} mode`, 'success');
  };

  const handleExportData = () => {
    try {
      const data = storageService.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `book-manager-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast('Data exported successfully!', 'success');
    } catch (error) {
      addToast('Failed to export data', 'error');
    }
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = e.target?.result as string;
        const success = storageService.importData(jsonData);
        if (success) {
          addToast('Data imported successfully! Please refresh the page.', 'success');
          setTimeout(() => window.location.reload(), 1500);
        } else {
          addToast('Invalid file format', 'error');
        }
      } catch (error) {
        addToast('Failed to import data', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDummyData = () => {
    setShowResetDialog(false);
    storageService.clearAll();
    addToast('Dummy data has been reset. Please refresh the page.', 'success');
    setTimeout(() => window.location.reload(), 1500);
  };

  const handleClearAll = () => {
    setShowClearDialog(false);
    storageService.clearAll();
    addToast('All data has been cleared. Please refresh the page.', 'success');
    setTimeout(() => window.location.reload(), 1500);
  };

  return (
    <ProtectedRoute>
      <main className="p-4 md:p-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-3 mb-8">
            <SettingsIcon className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Settings</h1>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Theme Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">Appearance</h2>

            <div className="space-y-4">
              <p className="text-muted-foreground mb-4">Choose your preferred theme</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Light Mode */}
                <motion.button
                  onClick={() => handleThemeChange('light')}
                  className={`p-6 rounded-lg border-2 transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3 justify-center">
                    <Sun className="w-6 h-6 text-yellow-500" />
                    <div className="text-left">
                      <p className="font-semibold text-foreground">Light Mode</p>
                      <p className="text-sm text-muted-foreground">Bright and clean</p>
                    </div>
                  </div>
                </motion.button>

                {/* Dark Mode */}
                <motion.button
                  onClick={() => handleThemeChange('dark')}
                  className={`p-6 rounded-lg border-2 transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3 justify-center">
                    <Moon className="w-6 h-6 text-slate-600" />
                    <div className="text-left">
                      <p className="font-semibold text-foreground">Dark Mode</p>
                      <p className="text-sm text-muted-foreground">Easy on the eyes</p>
                    </div>
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Export / Import */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">Data Management</h2>

            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground mb-4">Backup and restore your data</p>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Export Button */}
                  <motion.button
                    onClick={handleExportData}
                    className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-5 h-5" />
                    Export Collection (JSON)
                  </motion.button>

                  {/* Import Button */}
                  <motion.button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Upload className="w-5 h-5" />
                    Import Collection (JSON)
                  </motion.button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-red-50 dark:bg-red-950/20 border-2 border-red-200 dark:border-red-800/50 rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-6">Danger Zone</h2>

            <div className="space-y-4">
              <div>
                <p className="text-red-700 dark:text-red-300 mb-4">These actions are irreversible. Please be careful.</p>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Reset Dummy Data */}
                  <motion.button
                    onClick={() => setShowResetDialog(true)}
                    className="flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <RotateCcw className="w-5 h-5" />
                    Reset Dummy Data
                  </motion.button>

                  {/* Clear All */}
                  <motion.button
                    onClick={() => setShowClearDialog(true)}
                    className="flex items-center justify-center gap-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Trash2 className="w-5 h-5" />
                    Clear All Data
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dialogs */}
        <ConfirmDialog
          isOpen={showResetDialog}
          title="Reset Dummy Data"
          message="This will reset all your data and restore the dummy books collection. Continue?"
          confirmText="Reset"
          cancelText="Cancel"
          isDangerous
          onConfirm={handleResetDummyData}
          onCancel={() => setShowResetDialog(false)}
        />

        <ConfirmDialog
          isOpen={showClearDialog}
          title="Clear All Data"
          message="This will permanently delete all your books and settings. This action cannot be undone. Continue?"
          confirmText="Clear All"
          cancelText="Cancel"
          isDangerous
          onConfirm={handleClearAll}
          onCancel={() => setShowClearDialog(false)}
        />
      </main>
    </ProtectedRoute>
  );
}
