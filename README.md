# Netflix-Style Movie Application

A full-stack Netflix-style movie application built with React.js (Vite), Node.js + Express, and PostgreSQL.

## 🚀 Features

- **Authentication System**
  - User registration with password validation
  - Secure login with JWT tokens
  - Protected routes
  - Password hashing with bcrypt

- **Movie Search & Discovery**
  - Search movies using OMDb API
  - Display movies in a beautiful grid layout
  - View detailed movie information
  - Netflix-style dark theme UI

- **Modern UI/UX**
  - Responsive design
  - Loading states
  - Error handling
  - Smooth animations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
cd netflixproject
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file (copy from .env.example)
cp .env.example .env

# Edit .env file with your database credentials
# Update the following:
# - DB_HOST=localhost
# - DB_PORT=5432
# - DB_NAME=netflix_db
# - DB_USER=your_postgres_username
# - DB_PASSWORD=your_postgres_password
# - JWT_SECRET=your_super_secret_jwt_key
```

### 3. Database Setup

```bash
# Create PostgreSQL database
createdb netflix_db

# Or using psql:
psql -U postgres
CREATE DATABASE netflix_db;
\q
```

### 4. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Create a .env file (copy from .env.example)
cp .env.example .env

# The .env file should contain:
# VITE_API_URL=http://localhost:5000/api
```

## 🏃 Running the Application

### Start Backend Server

```bash
# From backend directory
npm run dev

# Server will run on http://localhost:5000
```

### Start Frontend Development Server

```bash
# From frontend directory (in a new terminal)
npm run dev

# Frontend will run on http://localhost:5173
```

## 📁 Project Structure

```
netflixproject/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── movieController.js    # Movie API logic
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── errorHandler.js      # Error handling middleware
│   ├── models/
│   │   └── User.js              # User model
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   └── movieRoutes.js       # Movie routes
│   ├── .env.example             # Environment variables example
│   ├── package.json
│   └── server.js                # Express server
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MovieCard.jsx    # Movie card component
│   │   │   ├── MovieModal.jsx   # Movie detail modal
│   │   │   └── LoadingSpinner.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Signup.jsx       # Signup page
│   │   │   └── Dashboard.jsx    # Main dashboard
│   │   ├── utils/
│   │   │   ├── api.js           # Axios configuration
│   │   │   └── auth.js          # Auth utilities
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # Entry point
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🔑 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user (protected)

### Movies

- `GET /api/movies/search?title=batman` - Search movies (protected)
- `GET /api/movies/:imdbID` - Get movie details (protected)

## 🔐 Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=netflix_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
OMDB_API_KEY=3668ff8c
OMDB_BASE_URL=https://www.omdbapi.com
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## 🎨 Features in Detail

### Authentication

- **Signup**: Full name, email, password with validation
- **Login**: Email and password authentication
- **Password Requirements**: Minimum 8 characters with uppercase, lowercase, and number
- **JWT Tokens**: Stored in localStorage and HTTP-only cookies

### Movie Features

- **Search**: Real-time movie search using OMDb API
- **Movie Cards**: Beautiful grid layout with posters
- **Movie Details**: Modal with full movie information including:
  - Title, Year, Runtime
  - IMDB Rating
  - Genre, Director, Actors
  - Plot, Awards

## 🐛 Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -U postgres -l`

### CORS Issues

- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that both servers are running

### Port Already in Use

- Change `PORT` in backend `.env` if 5000 is taken
- Update `VITE_API_URL` in frontend `.env` accordingly

## 📝 Notes

- The application uses PostgreSQL with Sequelize ORM
- JWT tokens expire after 7 days (configurable)
- Passwords are hashed using bcryptjs
- OMDb API key is included in the example (you may want to use your own)

## 🚀 Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong, random string
2. Set `NODE_ENV=production`
3. Update `FRONTEND_URL` to your production frontend URL
4. Use environment variables for all sensitive data
5. Enable HTTPS
6. Set up proper database backups

## 📄 License

This project is for educational purposes.
