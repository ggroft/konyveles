-- =============================================
-- CREATE DATABASE FOR SEWING RECIPE MANAGER
-- =============================================
-- 
-- Run this script FIRST on your MySQL server to create the database
-- 
-- Usage:
--   mysql -u root -p < create_database.sql
--

CREATE DATABASE IF NOT EXISTS sewing_recipe
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Grant permissions to the 'recipe' user
-- (Replace with your actual username if different)
GRANT ALL PRIVILEGES ON sewing_recipe.* TO 'recipe'@'%';
FLUSH PRIVILEGES;

USE sewing_recipe;

-- Show success message
SELECT 'Database sewing_recipe created successfully!' as status;
