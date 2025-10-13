import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "@shared/schema";

// Build MySQL connection configuration from environment variables
const getMySQLConfig = () => {
  const host = process.env.MYSQL_HOST;
  const port = parseInt(process.env.MYSQL_PORT || '3306');
  const database = process.env.MYSQL_DATABASE;
  const user = process.env.MYSQL_USER;
  const password = process.env.MYSQL_PASSWORD;

  if (!host || !database || !user || !password) {
    console.warn("MySQL connection details not fully configured. Using in-memory storage.");
    return null;
  }

  return {
    host,
    port,
    database,
    user,
    password,
  };
};

// Create MySQL connection pool (only if config is available)
const mysqlConfig = getMySQLConfig();
export const connection = mysqlConfig ? mysql.createPool(mysqlConfig) : null;

// Create Drizzle instance (only if connection is available)
export const db = connection ? drizzle(connection, { schema, mode: 'default' }) : null;

// Export connection status for application to check
export const isConnected = !!connection;
