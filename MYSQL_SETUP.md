# MySQL Setup Guide for Home Server Deployment

This guide explains how to set up and deploy the sewing recipe management application with MySQL on your home server.

## Prerequisites

- MySQL Server installed and running on your home server
- Node.js (version 18 or higher)
- The application code downloaded from Replit

## Step 1: Set Up MySQL Database

1. **Create the database** using the provided schema:

```bash
mysql -u your_username -p < database_schema.sql
```

2. **Verify the database** was created successfully:

```bash
mysql -u your_username -p -e "SHOW DATABASES;"
```

## Step 2: Configure Environment Variables

Create a `.env` file in the project root with your MySQL connection details:

```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_DATABASE=sewing_recipe_db
MYSQL_USER=your_mysql_username
MYSQL_PASSWORD=your_mysql_password
SESSION_SECRET=your_random_session_secret_here
```

**Important:** Replace the placeholders with your actual MySQL credentials.

## Step 3: Update Drizzle Configuration (Required)

The `drizzle.config.ts` file needs to be manually updated for MySQL. Replace its contents with:

```typescript
import { defineConfig } from "drizzle-kit";

// Build MySQL connection URL from individual environment variables
const buildMySQLUrl = () => {
  const host = process.env.MYSQL_HOST;
  const port = process.env.MYSQL_PORT || '3306';
  const database = process.env.MYSQL_DATABASE;
  const user = process.env.MYSQL_USER;
  const password = process.env.MYSQL_PASSWORD;

  if (!host || !database || !user || !password) {
    throw new Error("MySQL connection details missing. Required: MYSQL_HOST, MYSQL_DATABASE, MYSQL_USER, MYSQL_PASSWORD");
  }

  return `mysql://${user}:${password}@${host}:${port}/${database}`;
};

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "mysql",
  dbCredentials: {
    url: buildMySQLUrl(),
  },
});
```

## Step 4: Install Dependencies

```bash
npm install
```

## Step 5: Run the Application

```bash
npm run dev
```

The application will be accessible at `http://localhost:5000` or your server's IP address.

## Database Connection Details

The application includes:

- **`server/db.ts`** - MySQL connection configuration with connection pooling
- **`shared/schema.ts`** - MySQL-compatible table schemas
- **`database_schema.sql`** - Complete database schema with all tables

### Connection Behavior

The application gracefully handles missing MySQL credentials:
- If MySQL credentials are not configured, it will log a warning and fall back to in-memory storage
- If credentials are provided, it will attempt to connect to MySQL
- Connection pooling is used for better performance

## Offline Operation

Once set up, the application works completely offline on your local network:

1. **No internet required** - All data is stored in your local MySQL database
2. **Access via local network** - Use your server's IP address (e.g., `http://192.168.1.100:5000`)
3. **Persistent data** - All recipes, customers, orders, and materials are saved locally

## Database Tables

The MySQL database includes:

- `users` - User authentication
- `customers` - Customer information
- `materials` - Inventory with pricing and quantities
- `recipes` - Sewing patterns/projects
- `recipe_materials` - Materials required for each recipe
- `orders` - Customer orders with payment tracking
- `order_lines` - Order line items (recipes as products)
- `units_of_measure` - Configurable measurement units
- `material_types` - Configurable material categories
- `referrers` - Configurable referral sources

## Troubleshooting

### Connection Issues

If you encounter database connection errors:

1. Verify MySQL is running: `sudo systemctl status mysql`
2. Check credentials in `.env` file
3. Ensure the database exists: `mysql -u root -p -e "SHOW DATABASES;"`
4. Check MySQL user permissions: `GRANT ALL PRIVILEGES ON sewing_recipe_db.* TO 'your_user'@'localhost';`

### Port Already in Use

If port 5000 is already in use:

```bash
PORT=3000 npm run dev
```

### Package Installation Issues

If npm install fails:

```bash
rm -rf node_modules package-lock.json
npm install
```

## Current Status

✅ **MySQL Integration Complete!**

The application is now fully integrated with MySQL database persistence:

1. ✅ Database schema ready (`database_schema.sql`)
2. ✅ MySQL connection configured (`server/db.ts`)
3. ✅ All table definitions in MySQL format (`shared/schema.ts`)
4. ✅ Complete storage implementation (`server/storage.ts`)
5. ✅ Full REST API for all entities (`server/routes.ts`)

**All data is now persisted to MySQL:**
- Customers with full contact information
- Recipes with associated materials
- Materials inventory with pricing and quantities
- Orders with line items and payment tracking
- Settings (units of measure, material types, referrers)

Once deployed to your home server with MySQL configured, all data will be permanently stored and survive server restarts.
