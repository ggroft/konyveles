# MySQL Database Setup Guide

This guide will help you set up the MySQL database on your home server for the Sewing Recipe Manager application.

## Prerequisites

- MySQL Server installed on your home server
- MySQL credentials (username and password)
- Access to MySQL command line or a MySQL client (like MySQL Workbench, phpMyAdmin, etc.)

## Step 1: Create the Database

First, create a new database for the application:

```sql
CREATE DATABASE sewing_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or use your existing database name if you prefer.

## Step 2: Run the Setup Script

### Option A: Using MySQL Command Line

```bash
# Navigate to the project directory
cd /path/to/your/project

# Run the SQL script
mysql -u your_username -p your_database_name < database_setup.sql
```

You'll be prompted for your MySQL password.

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open the `database_setup.sql` file
4. Select your database
5. Execute the script

### Option C: Using phpMyAdmin

1. Log in to phpMyAdmin
2. Select your database
3. Go to the "SQL" tab
4. Copy and paste the contents of `database_setup.sql`
5. Click "Go" to execute

## Step 3: Configure Database Connection

After creating the database, you need to configure the application to connect to it.

### Set Environment Variables

You need to set these secrets in Replit:

1. **DATABASE_URL** (format):
   ```
   mysql://username:password@hostname:port/database_name
   ```
   
   Example:
   ```
   mysql://admin:mypassword@192.168.1.100:3306/sewing_manager
   ```

2. **DATA_SOURCE**:
   ```
   mysql
   ```

### In Replit:

1. Go to **Tools** → **Secrets**
2. Add **DATABASE_URL** with your MySQL connection string
3. Add **DATA_SOURCE** with value `mysql`
4. Restart the application

## What Gets Created

The setup script creates the following tables:

### Core Tables
- **customers** - Customer information and contacts
- **materials** - Inventory of materials with pricing
- **recipes** - Sewing project patterns
- **orders** - Customer orders with dates and payment info
- **order_lines** - Individual items in each order

### Settings Tables
- **units_of_measure** - Units like meters, yards, pieces (pre-populated)
- **material_types** - Types like fabric, thread, zipper (pre-populated)
- **referrers** - Referral sources like website, social media (pre-populated)

### Support Tables
- **users** - Authentication (for future use)
- **recipe_materials** - Links recipes to materials

## Initial Data

The script automatically inserts default settings:

**Units of Measure:**
- Meters (m), Centimeters (cm), Yards (yd), Feet (ft)
- Pieces (pcs), Kilograms (kg), Grams (g)

**Material Types:**
- Fabric, Thread, Zipper, Button, Elastic, Lining, Interfacing, Trim

**Referrer Sources:**
- Website, Social Media, Friend Referral, Advertisement, Walk-in, Other

## Verification

After running the setup, verify the tables were created:

```sql
SHOW TABLES;
```

You should see 10 tables listed.

Check the initial data:

```sql
SELECT * FROM units_of_measure;
SELECT * FROM material_types;
SELECT * FROM referrers;
```

## Troubleshooting

### Connection Issues

If you can't connect to MySQL:

1. **Check MySQL is running:**
   ```bash
   sudo systemctl status mysql
   ```

2. **Verify port is open (default 3306):**
   ```bash
   sudo netstat -tulpn | grep 3306
   ```

3. **Check user permissions:**
   ```sql
   SHOW GRANTS FOR 'your_username'@'%';
   ```

### Import Errors

If you get errors during import:

1. **Check MySQL version compatibility:**
   ```sql
   SELECT VERSION();
   ```
   This script requires MySQL 5.7+ or MariaDB 10.2+

2. **Verify character set support:**
   ```sql
   SHOW CHARACTER SET LIKE 'utf8mb4';
   ```

### Permission Issues

If you get "Access Denied" errors:

```sql
-- Grant necessary permissions
GRANT ALL PRIVILEGES ON sewing_manager.* TO 'your_username'@'%';
FLUSH PRIVILEGES;
```

## Remote Access Setup

If connecting from Replit to your home server:

1. **Enable remote connections in MySQL:**
   Edit `/etc/mysql/mysql.conf.d/mysqld.cnf`:
   ```
   bind-address = 0.0.0.0
   ```

2. **Create a user for remote access:**
   ```sql
   CREATE USER 'remote_user'@'%' IDENTIFIED BY 'secure_password';
   GRANT ALL PRIVILEGES ON sewing_manager.* TO 'remote_user'@'%';
   FLUSH PRIVILEGES;
   ```

3. **Configure firewall to allow MySQL port:**
   ```bash
   sudo ufw allow 3306/tcp
   ```

4. **Use your public IP or domain in DATABASE_URL**

## Maintenance

### Backup Database

```bash
mysqldump -u your_username -p sewing_manager > backup_$(date +%Y%m%d).sql
```

### Restore from Backup

```bash
mysql -u your_username -p sewing_manager < backup_20251014.sql
```

### Reset Database

To start fresh:

```bash
# Drop and recreate
mysql -u your_username -p -e "DROP DATABASE IF EXISTS sewing_manager; CREATE DATABASE sewing_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run setup again
mysql -u your_username -p sewing_manager < database_setup.sql
```

## Next Steps

After successful database setup:

1. ✅ Set `DATA_SOURCE=mysql` in Replit secrets
2. ✅ Set `DATABASE_URL` with your connection string
3. ✅ Restart the application
4. ✅ Verify in logs: "Active Data Source: mysql"
5. ✅ Start adding your customers, materials, and recipes!

## Support

If you encounter issues:

1. Check the application logs for error messages
2. Verify all environment variables are set correctly
3. Test database connection manually using MySQL client
4. Ensure your home server MySQL is accessible from the internet (if using Replit)
