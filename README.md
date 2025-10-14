# Sewing Recipe Manager

A full-stack web application for managing sewing recipes, materials inventory, customers, and orders. Built with React, TypeScript, and MySQL.

## Quick Start

### Prerequisites

- MySQL database (on your home server or cloud)
- Node.js 18+ installed

### Setup

1. **Create the MySQL Database**

   Run the SQL script to set up all tables:
   ```bash
   mysql -u your_username -p your_database_name < database_setup.sql
   ```

   See `DATABASE_SETUP_GUIDE.md` for detailed instructions.

2. **Configure Database Connection**

   Set the DATABASE_URL environment variable:
   ```bash
   export DATABASE_URL="mysql://username:password@hostname:port/database_name"
   ```

   Or in Replit:
   - Go to Tools → Secrets
   - Add secret: `DATABASE_URL`
   - Value: Your MySQL connection string

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Run the Application**
   ```bash
   npm run dev
   ```

   The application will be available at http://localhost:5000

## Features

- **Recipe Management** - Create and organize sewing project patterns with images
- **Materials Inventory** - Track materials with quantities, pricing, and dimensions
- **Customer Management** - Maintain customer contacts and information
- **Order Tracking** - Record customer orders with line items, payment status, and shipment details
- **Settings Configuration** - Customize units of measure, material types, and referral sources

## Database Structure

The application uses MySQL with the following core tables:

- `customers` - Customer information
- `materials` - Inventory of materials
- `recipes` - Sewing project patterns
- `recipe_materials` - Materials required for each recipe
- `orders` - Customer orders
- `order_lines` - Individual items in each order
- `units_of_measure` - Configurable units (pre-populated)
- `material_types` - Material categories (pre-populated)
- `referrers` - Referral sources (pre-populated)

## Technology Stack

**Frontend:**
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS + shadcn/ui components
- TanStack Query for data fetching
- Wouter for routing

**Backend:**
- Express.js with TypeScript
- Drizzle ORM for MySQL
- Zod for validation
- Transaction support for data integrity

## Project Structure

```
├── client/          # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   └── lib/         # Utilities and helpers
├── server/          # Backend Express application
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API routes
│   ├── storage.ts   # Database operations
│   └── db.ts        # Database connection
├── shared/          # Shared types and schemas
│   └── schema.ts    # Database schema and types
└── database_setup.sql  # Database creation script
```

## Environment Variables

- `DATABASE_URL` - MySQL connection string (required)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)

## Documentation

- `DATABASE_SETUP_GUIDE.md` - Complete database setup instructions
- `database_setup.sql` - SQL script to create all tables
- `replit.md` - Detailed project architecture and history

## Offline Operation

This application is designed to work offline on your home server. Once the MySQL database is set up locally, no internet connection is required for operation.

## License

Private use only.
