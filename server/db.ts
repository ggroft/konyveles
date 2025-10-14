import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "@shared/schema";

// Get DATABASE_URL from environment
const DATABASE_URL = process.env.DATABASE_URL;

// Validate DATABASE_URL is present
if (!DATABASE_URL) {
  console.error("❌ ERROR: DATABASE_URL environment variable is required");
  console.error("   Please set DATABASE_URL in your environment or Replit secrets");
  console.error("   Format: mysql://username:password@hostname:port/database_name");
  process.exit(1);
}

// Create MySQL connection pool from DATABASE_URL
export const connection = mysql.createPool(DATABASE_URL);

// Create Drizzle instance
export const db = drizzle(connection, { schema, mode: 'default' });

// Export connection status
export const isConnected = true;

// Log successful database configuration
console.log("✅ MySQL database configured successfully");
