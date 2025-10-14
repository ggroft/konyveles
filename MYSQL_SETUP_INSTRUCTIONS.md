# MySQL Setup Instructions

## Quick Start - 3 Steps to Get Everything Working

Your application is **fully configured for MySQL** - you just need to set up the database on your server!

### Step 1: Create the Database

Run this command on your MySQL server:

```bash
mysql -u root -p < create_database.sql
```

This will:
- Create the `sewing_recipe` database
- Grant permissions to the `recipe` user
- Set proper character encoding (UTF-8)

### Step 2: Create All Tables

Run this command on your MySQL server:

```bash
mysql -u recipe -p sewing_recipe < database_setup.sql
```

This will create all tables for:
- ✅ Recipes (with images)
- ✅ Materials (inventory with pricing)
- ✅ Customers (contact information)
- ✅ Orders (with line items and payment tracking)
- ✅ Settings (units of measure, material types, referrers)

### Step 3: Add Test Data (Optional)

To populate the database with sample data for testing:

```bash
mysql -u recipe -p sewing_recipe < test_data.sql
```

This will add:
- 8 Units of Measure (Meter, Yard, Piece, etc.)
- 8 Material Types (Fabric, Thread, Notions, etc.)
- 6 Referrer Sources (Website, Facebook, Instagram, etc.)
- 5 Customers (Portuguese sample customers)
- 14 Materials in inventory (Fabrics, threads, buttons, etc.)
- 5 Recipes (Summer Dress, Tote Bag, Pillowcase, Apron, Scarf)
- 5 Orders with line items

### Step 4: Restart the Application

In Replit, just type:
```
restart
```

## What's Already Done ✅

Your application is **completely configured for MySQL**:

### Backend (100% MySQL)
- ✅ MySQL connection using `mysql2` driver
- ✅ Drizzle ORM with MySQL schema
- ✅ All tables use MySQL data types
- ✅ Decimal fields configured for MySQL
- ✅ Transaction support for atomic operations

### API Routes (100% Complete)
- ✅ **Customers**: GET, POST, PATCH, DELETE `/api/customers`
- ✅ **Recipes**: GET, POST, PATCH, DELETE `/api/recipes` (with materials)
- ✅ **Materials**: GET, POST, PATCH, DELETE `/api/materials`
- ✅ **Orders**: GET, POST, PATCH, DELETE `/api/orders` (with line items)
- ✅ **Settings**: Units, Material Types, Referrers

### Frontend (100% MySQL API)
- ✅ **Recipes Page**: Browse, add, edit, delete recipes
- ✅ **Recipe Detail**: View recipe with materials and image
- ✅ **Materials Page**: Manage inventory with pricing
- ✅ **Customers Page**: Manage customer information
- ✅ **Customer Detail**: View customer with complete order history
- ✅ **Orders**: Track orders with line items, payment status, shipment
- ✅ **Admin Settings**: Configure units, materials, referrers

### Data Features
- ✅ Image upload for recipes (base64 storage)
- ✅ Recipe-material relationships with quantities
- ✅ Order line items linking recipes as products
- ✅ Payment tracking (status, type, discount, bill number)
- ✅ Shipment tracking (dates, types, deadlines)
- ✅ Currency and unit configuration

## Current Database Connection

```
Host: 188.173.132.162
Port: 3306
User: recipe
Database: sewing_recipe
```

## Verify It's Working

After completing the 3 steps above, test the connection:

```bash
curl http://localhost:5000/api/customers
```

You should see `[]` (empty array) instead of an error!

## What Tables Will Be Created?

1. **users** - Authentication (future use)
2. **units_of_measure** - Measurement units (meters, yards, etc.)
3. **material_types** - Material categories (fabric, thread, etc.)
4. **referrers** - Customer referral sources
5. **customers** - Customer contact information
6. **materials** - Inventory with dimensions and pricing
7. **recipes** - Sewing project patterns with images
8. **recipe_materials** - Recipe-material relationships
9. **orders** - Customer orders with payment/shipment tracking
10. **order_lines** - Order line items (products sold)

## Troubleshooting

### Error: "Access denied for user 'recipe'"
```sql
GRANT ALL PRIVILEGES ON sewing_recipe.* TO 'recipe'@'%';
FLUSH PRIVILEGES;
```

### Error: "Unknown database 'sewing_recipe'"
Run `create_database.sql` first!

### Error: "Table doesn't exist"
Run `database_setup.sql` to create all tables.

## Files Reference

- **create_database.sql** - Creates the database (run first)
- **database_setup.sql** - Creates all tables (run second)
- **DATABASE_SETUP_GUIDE.md** - Detailed guide with sample data
