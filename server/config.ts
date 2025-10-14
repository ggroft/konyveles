/**
 * Application Configuration
 * 
 * Set DATA_SOURCE to control which data storage to use:
 * - 'mysql': Use MySQL database (requires DATABASE_URL environment variable)
 * - 'mock': Use in-memory mock data for development/testing
 */

export const config = {
  // Change this to 'mysql' or 'mock'
  DATA_SOURCE: (process.env.DATA_SOURCE || 'mock') as 'mysql' | 'mock',
  
  // Server configuration
  PORT: process.env.PORT || 5000,
  
  // Database configuration (only used when DATA_SOURCE is 'mysql')
  DATABASE_URL: process.env.DATABASE_URL || '',
};

// Validation
if (config.DATA_SOURCE === 'mysql' && !config.DATABASE_URL) {
  console.warn('⚠️  WARNING: DATA_SOURCE is set to "mysql" but DATABASE_URL is not configured.');
  console.warn('⚠️  Please set the DATABASE_URL environment variable or change DATA_SOURCE to "mock".');
}

// Log current configuration
console.log('📋 Configuration:');
console.log(`   DATA_SOURCE env var: ${process.env.DATA_SOURCE || '(not set - using default)'}`);
console.log(`   Active Data Source: ${config.DATA_SOURCE}`);
if (config.DATA_SOURCE === 'mysql') {
  console.log(`   Database URL: ${config.DATABASE_URL ? '✓ Connected' : '✗ Not configured'}`);
}
