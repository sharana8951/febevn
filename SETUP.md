# Quick Setup Guide

Follow these steps to get the application running:

## Step 1: Install PostgreSQL

Make sure PostgreSQL is installed and running on your system.

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
Download and install from https://www.postgresql.org/download/windows/

## Step 2: Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE netflix_db;

# Exit psql
\q
```

## Step 3: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and update:
- `DB_USER` (usually `postgres`)
- `DB_PASSWORD` (your PostgreSQL password)
- `JWT_SECRET` (any random string for production)

## Step 4: Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
```

The frontend `.env` should already have the correct API URL.

## Step 5: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Step 6: Access the Application

Open your browser and navigate to: `http://localhost:5173`

## Testing the Application

1. **Sign Up**: Create a new account
   - Use a valid email format
   - Password must be at least 8 characters with uppercase, lowercase, and number

2. **Login**: Sign in with your credentials

3. **Search Movies**: Use the search bar to find movies (e.g., "batman", "inception")

4. **View Details**: Click on any movie card to see full details

5. **Logout**: Click the logout button in the navbar

## Troubleshooting

### Database Connection Error
- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `backend/.env`
- Ensure database exists: `psql -U postgres -l`

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

### CORS Errors
- Ensure `FRONTEND_URL` in `backend/.env` matches your frontend URL
- Default: `http://localhost:5173`

### Module Not Found Errors
- Run `npm install` in both `backend/` and `frontend/` directories
- Delete `node_modules` and `package-lock.json`, then reinstall
