# DevTrack – Developer Project Management Dashboard

A full-stack developer project management dashboard built with React.js, Node.js, Express.js, and MongoDB.

![DevTrack](https://img.shields.io/badge/DevTrack-v1.0.0-6366f1?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)

## ✨ Features

- 🔐 **Login & Authentication** — JWT-based secure authentication
- 📁 **Project Management** — Full CRUD operations for projects
- ✅ **Task Progress** — Track tasks with status boards (Todo, In Progress, Review, Done)
- 🔗 **GitHub Repository Links** — Link projects to GitHub repos
- 🌓 **Dark/Light Mode** — Beautiful theme switching with glassmorphism UI
- 🔍 **Search & Filters** — Filter projects by status, priority, and search terms
- 📊 **Dashboard Analytics** — Visual charts and statistics

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Vite, Chart.js, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JWT (JSON Web Tokens) |
| Deployment | Vercel (Frontend), Render (Backend) |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/devtrack.git
cd devtrack
```

2. **Setup Backend**
```bash
cd server
npm install
```

Create a `.env` file in `server/`:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

3. **Setup Frontend**
```bash
cd client
npm install
```

Create a `.env` file in `client/`:
```env
VITE_API_URL=http://localhost:5000/api
```

4. **Run Development Servers**

Backend:
```bash
cd server
npm run dev
```

Frontend (in another terminal):
```bash
cd client
npm run dev
```

## 📦 Deployment

- **Frontend**: Deployed on [Vercel](https://vercel.com)
- **Backend**: Deployed on [Render](https://render.com)

## 📄 License

MIT License

## 👨‍💻 Author

Built with ❤️ using DevTrack
