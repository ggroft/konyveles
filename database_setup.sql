-- =============================================
-- SEWING RECIPE MANAGER - DATABASE SETUP
-- MySQL Database Schema
-- =============================================
-- 
-- This script creates all tables needed for the Sewing Recipe Manager application.
-- Run this script on your MySQL home server to set up the database.
--
-- Usage:
--   mysql -u your_username -p your_database_name < database_setup.sql
--

-- Drop existing tables (in reverse order of dependencies)
DROP TABLE IF EXISTS order_lines;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS recipe_materials;
DROP TABLE IF EXISTS recipes;
DROP TABLE IF EXISTS materials;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS referrers;
DROP TABLE IF EXISTS material_types;
DROP TABLE IF EXISTS units_of_measure;
DROP TABLE IF EXISTS users;

-- =============================================
-- AUTHENTICATION TABLES
-- =============================================

CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- SETTINGS TABLES
-- =============================================

CREATE TABLE units_of_measure (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    abbreviation VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE material_types (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE referrers (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    value VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- CUSTOMER TABLES
-- =============================================

CREATE TABLE customers (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    country VARCHAR(100) NOT NULL,
    county VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_address TEXT NOT NULL,
    phone_number VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    referrer VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_customer_name (name),
    INDEX idx_customer_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- INVENTORY TABLES
-- =============================================

CREATE TABLE materials (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    unit_of_measure VARCHAR(50) NOT NULL,
    length DECIMAL(10, 2) NULL,
    width DECIMAL(10, 2) NULL,
    quantity DECIMAL(10, 2) NOT NULL DEFAULT 0,
    unit_price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_material_name (name),
    INDEX idx_material_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- RECIPE TABLES
-- =============================================

CREATE TABLE recipes (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    instructions TEXT NOT NULL,
    image_url TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_recipe_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE recipe_materials (
    id VARCHAR(36) PRIMARY KEY,
    recipe_id VARCHAR(36) NOT NULL,
    material_name VARCHAR(255) NOT NULL,
    quantity DECIMAL(10, 2) NOT NULL,
    unit_of_measure VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    INDEX idx_recipe_materials_recipe_id (recipe_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- ORDER TABLES
-- =============================================

CREATE TABLE orders (
    id VARCHAR(36) PRIMARY KEY,
    customer_id VARCHAR(36) NOT NULL,
    order_number VARCHAR(100) NOT NULL UNIQUE,
    order_date DATE NOT NULL,
    order_deadline DATE NOT NULL,
    shipment_date DATE NULL,
    shipment_type ENUM('postal', 'courier', 'pickup') NOT NULL DEFAULT 'postal',
    payment_status ENUM('pending', 'paid', 'overdue', 'cancelled') NOT NULL DEFAULT 'pending',
    payment_type ENUM('cash', 'card', 'bank_transfer', 'online') NOT NULL DEFAULT 'cash',
    discount DECIMAL(5, 2) NOT NULL DEFAULT 0,
    bill_number VARCHAR(100) NOT NULL,
    referrer VARCHAR(100) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    INDEX idx_orders_customer_id (customer_id),
    INDEX idx_orders_order_number (order_number),
    INDEX idx_orders_order_date (order_date),
    INDEX idx_orders_payment_status (payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE order_lines (
    id VARCHAR(36) PRIMARY KEY,
    order_id VARCHAR(36) NOT NULL,
    recipe_id VARCHAR(36) NOT NULL,
    recipe_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    line_total DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_lines_order_id (order_id),
    INDEX idx_order_lines_recipe_id (recipe_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- SEED DATA - INITIAL SETTINGS
-- =============================================

-- Insert default units of measure
INSERT INTO units_of_measure (id, name, abbreviation) VALUES
(UUID(), 'Meters', 'm'),
(UUID(), 'Centimeters', 'cm'),
(UUID(), 'Yards', 'yd'),
(UUID(), 'Feet', 'ft'),
(UUID(), 'Pieces', 'pcs'),
(UUID(), 'Kilograms', 'kg'),
(UUID(), 'Grams', 'g');

-- Insert default material types
INSERT INTO material_types (id, name) VALUES
(UUID(), 'Fabric'),
(UUID(), 'Thread'),
(UUID(), 'Zipper'),
(UUID(), 'Button'),
(UUID(), 'Elastic'),
(UUID(), 'Lining'),
(UUID(), 'Interfacing'),
(UUID(), 'Trim');

-- Insert default referrer sources
INSERT INTO referrers (id, name, value) VALUES
(UUID(), 'Website', 'site'),
(UUID(), 'Social Media', 'social'),
(UUID(), 'Friend Referral', 'friend'),
(UUID(), 'Advertisement', 'ad'),
(UUID(), 'Walk-in', 'walkin'),
(UUID(), 'Other', 'other');

-- =============================================
-- COMPLETION MESSAGE
-- =============================================

SELECT 'Database setup completed successfully!' AS status;
SELECT 'Tables created: users, units_of_measure, material_types, referrers, customers, materials, recipes, recipe_materials, orders, order_lines' AS info;
