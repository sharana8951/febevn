# Quick Fix: Start PostgreSQL

The signup is failing because PostgreSQL isn't running. Here's how to fix it:

## Option 1: Start PostgreSQL (macOS)

```bash
# If installed via Homebrew:
brew services start postgresql

# Or if installed via Postgres.app, just open the app

# Or manually:
pg_ctl -D /usr/local/var/postgres start
```

## Option 2: Create Database

Once PostgreSQL is running:

```bash
# Create the database
createdb netflix_db

# Or using psql:
psql -U postgres
CREATE DATABASE netflix_db;
\q
```

## Option 3: Update .env File

Make sure your `backend/.env` has the correct PostgreSQL password:

```env
DB_PASSWORD=your_actual_postgres_password
```

## Verify PostgreSQL is Running

```bash
# Check if PostgreSQL is running
psql -U postgres -c "SELECT version();"
```

If this works, restart the backend server and try signing up again!
