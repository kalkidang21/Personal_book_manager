# 📚 Personal Book Manager

A modern **Personal Book Manager** built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**. The application provides an elegant dashboard for managing a personal book collection with authentication, CRUD operations, analytics, search, filters, and persistent LocalStorage support.

## 🚀 Features

- 🔐 Dummy Authentication with Protected Routes
- 📖 Add, View, Edit, and Delete Books
- 📊 Interactive Dashboard & Analytics
- 🔍 Real-time Search and Filters
- ⭐ Book Ratings and Reading Status
- 🌙 Dark / Light Theme
- 💾 LocalStorage Persistence
- 📤 Export & Import Book Collection (JSON)
- 📱 Fully Responsive Design
- 🎨 Modern SaaS UI with Glassmorphism
- ⚡ Smooth Animations using Framer Motion

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Forms:** React Hook Form
- **Validation:** Zod
- **Storage:** LocalStorage

---

## 📂 Project Structure

```
app/
components/
contexts/
data/
hooks/
lib/
services/
types/
public/
```

---

## 🔑 Dummy Login Credentials

| Field | Value |
|-------|-------|
| Name | Kalki Dang |
| Email | kalki.dang@example.com |
| Password | Kalki@123 |

---

## 📖 Book Features

Each book contains:

- Cover Image
- Title
- Author
- Genre
- Tags
- Reading Status
- Rating
- Notes
- Date Added

Supported reading statuses:

- Want To Read
- Reading
- Completed

---

## 📊 Dashboard

The dashboard displays:

- Total Books
- Want To Read
- Reading
- Completed
- Favourite Authors
- Recently Added Books
- Reading Progress
- Quick Add Book

Statistics update automatically after every CRUD operation.

---

## 📈 Analytics

Interactive charts built with **Recharts**:

- Pie Chart – Books by Reading Status
- Bar Chart – Books by Genre

Charts update automatically whenever book data changes.

---

## 🔍 Search & Filters

### Search

- Book Title
- Author
- Tags

### Filters

- All
- Want To Read
- Reading
- Completed
- Genre

### Sorting

- Newest
- Oldest
- Alphabetical
- Rating

---

## ⚙️ Settings

- Dark / Light Theme
- Export Collection
- Import Collection
- Reset Dummy Data
- Clear LocalStorage

---

## 💾 LocalStorage Keys

The application stores:

- `user`
- `books`
- `theme`
- `settings`
- `isLoggedIn`

Dummy data is created only on the first launch and is never overwritten.

---

## 🏗️ Architecture

The project follows a modular architecture with dedicated service layers.

```
UI Components
      │
      ▼
React Context
      │
      ▼
Service Layer
(authService)
(bookService)
(storageService)
      │
      ▼
LocalStorage
```

This design allows LocalStorage to be replaced with an Express.js + MongoDB backend with minimal changes.

---

## ▶️ Installation

Clone the repository:

```bash
git clone https://github.com/kalkidang21/Personal_book_manager.git
```

Navigate to the project directory:

```bash
cd Personal_book_manager
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

---

## 🎯 Future Enhancements

- Express.js Backend
- MongoDB Database
- JWT Authentication
- Cloud Image Upload
- User Accounts
- Book Recommendations
- Reading Goals
- Pagination
- REST API Integration

---

## 👨‍💻 Author

**Kalki Dang**

GitHub: https://github.com/kalkidang21

---

## 📄 License

This project is developed for educational and college submission purposes.