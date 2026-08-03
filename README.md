# 🚀 Task Flow — Modern Task & Workspace Management

**Task Flow** is a sleek, modern React application built with **Vite** and **Tailwind CSS**. It provides an intuitive workspace for managing daily tasks, tracking completion stats, and organizing work across categories and priorities.

---

## ✨ Features

- 📝 **Interactive Task Management**: Create, complete, and delete tasks dynamically.
- 🏷️ **Categorization & Priorities**: Group tasks into categories (*Work, Personal, Urgent, General*) and tag them with priority levels (*High, Medium, Low*).
- 💾 **Persistent Local Storage**: Tasks and user session data persist locally in your browser.
- ⏰ **Real-time Live Clock**: Built-in digital clock widget right on your dashboard.
- 🔒 **Authentication & Protected Routes**: Simulated user sign-in and sign-up with protected application routes.
- 🎨 **Modern Responsive UI**: Clean, accessible layout built with Tailwind CSS and Lucide React icons.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (version 16 or higher) installed on your machine.

### Installation

1. Clone or extract the project folder:
   ```bash
   cd task-management-main
   ```

2. Install the required dependencies:
   ```bash
   npm install
   ```

---

## 💻 Running the Application

### Option 1: Local Development Server (Recommended)

Start the Vite development server:
```bash
npm run dev
```

Once running, click the URL shown in your terminal (typically **`http://localhost:5173`**) to open the app in your browser.

> ⚠️ **Important Note:** Do **not** open `index.html` by double-clicking it directly in your file explorer. Modern JavaScript modules used by Vite require a web server to function properly; opening the HTML file directly will result in a blank white screen.

---

### Option 2: Production Build & Local Preview

To build the app for production and test the static output locally:

1. Build the production files:
   ```bash
   npm run build
   ```

2. Preview the built app:
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```text
task-management-main/
├── public/
│   └── Logo.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CreateTaskModal.jsx
│   │   ├── DigitalClock.jsx
│   │   └── Sidebar.jsx
│   ├── context/
│   │   └── userContext.jsx
│   ├── pages/
│   │   ├── dashboard-page.jsx
│   │   ├── Group-page.jsx
│   │   ├── group-work.jsx
│   │   ├── login-page.jsx
│   │   ├── signup-page.jsx
│   │   ├── profile-page.jsx
│   │   └── error-page.jsx
│   ├── utils/
│   │   └── Protected.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```
