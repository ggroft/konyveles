-- Sewing Recipe Management Application - MySQL Database Schema
-- Created for home server deployment

-- Drop tables if they exist (use with caution!)
-- DROP TABLE IF EXISTS order_lines;
-- DROP TABLE IF EXISTS orders;
-- DROP TABLE IF EXISTS recipe_materials;
-- DROP TABLE IF EXISTS recipes;
-- DROP TABLE IF EXISTS materials;
-- DROP TABLE IF EXISTS customers;
-- DROP TABLE IF EXISTS referrers;
-- DROP TABLE IF EXISTS material_types;
-- DROP TABLE IF EXISTS units_of_measure;
-- DROP TABLE IF EXISTS users;

-- Create database (uncomment and modify as needed)
-- CREATE DATABASE IF NOT EXISTS sewing_recipe_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE sewing_recipe_db;

-- =============================================
-- AUTHENTICATION TABLES
-- =============================================

CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- SETTINGS TABLES
-- =============================================

CREATE TABLE units_of_measure (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL,
    abbreviation VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE material_types (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE referrers (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL,
    value VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- CUSTOMER TABLES
-- =============================================

CREATE TABLE customers (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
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
    INDEX idx_customer_email (email),
    INDEX idx_customer_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- INVENTORY TABLES
-- =============================================

CREATE TABLE materials (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    unit_of_measure VARCHAR(50) NOT NULL,
    length DECIMAL(10,2) NULL,
    width DECIMAL(10,2) NULL,
    quantity DECIMAL(10,2) NOT NULL DEFAULT 0,
    unit_price DECIMAL(10,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_material_type (type),
    INDEX idx_material_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- RECIPE TABLES
-- =============================================

CREATE TABLE recipes (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    instructions TEXT NOT NULL,
    image_url TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_recipe_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE recipe_materials (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    recipe_id VARCHAR(36) NOT NULL,
    material_name VARCHAR(255) NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    unit_of_measure VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    INDEX idx_recipe_material_recipe (recipe_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- ORDER TABLES
-- =============================================

CREATE TABLE orders (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    customer_id VARCHAR(36) NOT NULL,
    order_number VARCHAR(100) NOT NULL UNIQUE,
    order_date DATE NOT NULL,
    order_deadline DATE NOT NULL,
    shipment_date DATE NULL,
    shipment_type ENUM('postal', 'courier', 'pickup') NOT NULL DEFAULT 'postal',
    payment_status ENUM('pending', 'paid', 'overdue', 'cancelled') NOT NULL DEFAULT 'pending',
    payment_type ENUM('cash', 'card', 'bank_transfer', 'online') NOT NULL DEFAULT 'cash',
    discount DECIMAL(5,2) NOT NULL DEFAULT 0,
    bill_number VARCHAR(100) NOT NULL,
    referrer VARCHAR(100) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    INDEX idx_order_customer (customer_id),
    INDEX idx_order_number (order_number),
    INDEX idx_order_date (order_date),
    INDEX idx_payment_status (payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE order_lines (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    order_id VARCHAR(36) NOT NULL,
    recipe_id VARCHAR(36) NOT NULL,
    recipe_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_line_order (order_id),
    INDEX idx_order_line_recipe (recipe_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- INSERT DEFAULT SETTINGS DATA
-- =============================================

-- Default Units of Measure
INSERT INTO units_of_measure (name, abbreviation) VALUES
('Meter', 'm'),
('Square Meter', 'm²'),
('Piece', 'pc'),
('Yard', 'yd'),
('Kilogram', 'kg');

-- Default Material Types
INSERT INTO material_types (name) VALUES
('Fabric'),
('Thread'),
('Notions'),
('Interfacing'),
('Elastic');

-- Default Referrers
INSERT INTO referrers (name, value) VALUES
('Website', 'site'),
('Messenger', 'messenger'),
('Facebook', 'facebook'),
('Instagram', 'instagram'),
('Referral', 'referral'),
('Other', 'other');

-- =============================================
-- SAMPLE USER (Optional - for testing)
-- Password should be hashed in production!
-- =============================================
-- INSERT INTO users (username, password) VALUES
-- ('admin', 'hashed_password_here');

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

-- Already created inline with tables above
-- Additional indexes can be added here as needed

-- =============================================
-- NOTES
-- =============================================
-- 1. All IDs use UUID format (VARCHAR(36))
-- 2. All tables use InnoDB engine for foreign key support
-- 3. UTF8MB4 character set for full Unicode support
-- 4. Timestamps track creation and updates
-- 5. Foreign keys with CASCADE delete for data integrity
-- 6. Indexes added for frequently queried columns
