# Quick Start - MySQL Setup

Your Sewing Recipe Manager is now configured to use **MySQL only**.

## ✅ Current Status

The application is running and connected to your MySQL database using the `DATABASE_URL` secret.

## Database Setup (One-Time)

If you haven't set up the database tables yet:

1. **Run the setup script on your MySQL server:**
   ```bash
   mysql -u your_username -p your_database_name < database_setup.sql
   ```

2. **That's it!** The script creates all tables and adds default settings.

See `DATABASE_SETUP_GUIDE.md` for detailed instructions.

## Environment Configuration

The application requires only ONE environment variable:

### DATABASE_URL
**Already set in your Replit Secrets** ✅

Format: `mysql://username:password@hostname:port/database_name`

Example: `mysql://admin:mypassword@192.168.1.100:3306/sewing_manager`

### Optional Cleanup

You have some old environment variables that are no longer needed:
- MYSQL_HOST
- MYSQL_PORT  
- MYSQL_DATABASE
- MYSQL_USER
- MYSQL_PASSWORD

These can be safely deleted from Replit Secrets, but they won't cause any issues if left there.

## Running the Application

The application starts automatically:
```bash
npm run dev
```

When it starts, you'll see:
```
✅ MySQL database configured successfully
[express] serving on port 5000
```

## Files You Need

- **`database_setup.sql`** - Creates all database tables (run once)
- **`DATABASE_SETUP_GUIDE.md`** - Complete setup instructions  
- **`README.md`** - Project overview

## What's Removed

The following have been removed as requested:
- ❌ Mock data functionality
- ❌ Configuration switching (DATA_SOURCE)
- ❌ In-memory storage option

## Features Ready to Use

Once your database is set up, you can:

✅ Manage customers and their information  
✅ Track materials inventory with pricing  
✅ Create sewing recipes with images  
✅ Record customer orders with line items  
✅ Configure units of measure and material types  

## Need Help?

- **Database Setup**: See `DATABASE_SETUP_GUIDE.md`
- **Connection Issues**: Check that DATABASE_URL is correct in Replit Secrets
- **Table Creation**: Run `database_setup.sql` on your MySQL server

Your application is now MySQL-only and ready to use! 🎉
