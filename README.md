# 📚 BookHub - Library Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing a library's book collection.

## ✨ Features

- 📖 Browse and search books
- ➕ Add new books to the collection
- ✏️ Edit book details
- 🗑️ Delete books from the collection
- 📱 Responsive design with modern UI
- 🎨 Beautiful gradient navbar with active link highlighting

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📁 Project Structure

```
new-project/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── public/            # Static assets
│   └── package.json
│
├── server/                # Backend Express application
│   ├── controllers/       # Route controllers
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── database.js       # Database connection
│   ├── index.js          # Server entry point
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd new-project
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**

   Create `.env` file in the `server` directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/library
   CLIENT_URL=http://localhost:5173
   PORT=8000
   ```

   Create `.env` file in the `client` directory (if needed):
   ```env
   VITE_API_URL=http://localhost:8000
   ```

5. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

6. **Run the application**

   In the `server` directory:
   ```bash
   npm run dev
   ```

   In the `client` directory (in a new terminal):
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000

## 🌐 Deployment

### Deploy to Vercel

#### Backend Deployment
1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Select the `server` directory
5. Add environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `CLIENT_URL` - Your frontend URL
6. Deploy!

#### Frontend Deployment
1. In Vercel, create a new project
2. Select the same repository
3. Select the `client` directory
4. Add environment variable:
   - `VITE_API_URL` - Your backend URL
5. Deploy!

### MongoDB Atlas Setup
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Whitelist IP addresses (0.0.0.0/0 for Vercel)
5. Get your connection string
6. Add to Vercel environment variables

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/book` | Get all books |
| POST | `/book` | Create a new book |
| PUT | `/book/:id` | Update a book |
| DELETE | `/book/:id` | Delete a book |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Your Name - [GitHub Profile](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- React documentation
- Express.js documentation
- MongoDB documentation
- Tailwind CSS
