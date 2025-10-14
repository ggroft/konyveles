# Data Source Configuration

This application supports two data storage modes: **MySQL** (production) and **Mock** (development/testing).

## Quick Setup

### Option 1: Use Mock Data (Default - No setup required)

The application is configured to use mock in-memory data by default. Just run the application and it will work with test data.

```bash
npm run dev
```

### Option 2: Use MySQL Database

To use your MySQL database on your home server:

1. **Set the DATA_SOURCE environment variable:**

   ```bash
   export DATA_SOURCE=mysql
   ```

2. **Ensure DATABASE_URL is configured** (already set in your Replit secrets):

   Your DATABASE_URL should be in this format:
   ```
   mysql://username:password@hostname:port/database_name
   ```

3. **Run the application:**

   ```bash
   npm run dev
   ```

## Configuration File

The configuration is managed in `server/config.ts`:

```typescript
export const config = {
  // Change this to 'mysql' or 'mock'
  DATA_SOURCE: (process.env.DATA_SOURCE || 'mock') as 'mysql' | 'mock',
  
  // Server configuration
  PORT: process.env.PORT || 5000,
  
  // Database configuration (only used when DATA_SOURCE is 'mysql')
  DATABASE_URL: process.env.DATABASE_URL || '',
};
```

## Switching Between Modes

### Temporary Switch (current session only):

```bash
# Use MySQL for this session
DATA_SOURCE=mysql npm run dev

# Use Mock data for this session
DATA_SOURCE=mock npm run dev
```

### Permanent Switch:

Add to your `.env` file or Replit secrets:
```
DATA_SOURCE=mysql
```

## Data Storage Details

### MySQL Mode
- **Uses**: External MySQL database on your home server
- **Requires**: DATABASE_URL environment variable
- **Persistence**: All data is stored permanently in MySQL
- **Transactions**: Full ACID compliance with transaction support
- **Best for**: Production use, offline operation on home server

### Mock Mode
- **Uses**: In-memory storage (resets on server restart)
- **Requires**: No setup or configuration
- **Persistence**: Data is lost when server restarts
- **Initial Data**: Pre-populated with test data (customers, orders, settings)
- **Best for**: Development, testing, demonstrations

## Verifying Current Mode

When the server starts, you'll see a log message indicating which mode is active:

```
📋 Configuration:
   Data Source: mock
```

or

```
📋 Configuration:
   Data Source: mysql
   Database: ✓ Connected
```

## Troubleshooting

### MySQL Connection Issues

If you see:
```
⚠️  WARNING: DATA_SOURCE is set to "mysql" but DATABASE_URL is not configured.
```

**Solution**: Either set the DATABASE_URL or switch to mock mode:
```bash
export DATA_SOURCE=mock
```

### Port Already in Use

If you see `EADDRINUSE: address already in use 0.0.0.0:5000`:

**Solution**: Kill the existing process:
```bash
pkill -f "tsx server/index.ts"
npm run dev
```

## Notes

- Both modes use the same API interface, so switching is seamless
- Mock mode includes pre-configured settings (units of measure, material types, referrers)
- Mock mode data is perfect for testing without affecting your production database
- For offline operation on your home server, use MySQL mode with your local database
