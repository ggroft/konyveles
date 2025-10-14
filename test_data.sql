-- =============================================
-- TEST DATA FOR SEWING RECIPE MANAGER
-- =============================================
-- 
-- Run this script to populate your MySQL database with sample data
-- Usage:
--   mysql -u recipe -p sewing_recipe < test_data.sql
--

USE sewing_recipe;

-- =============================================
-- SETTINGS DATA
-- =============================================

-- Units of Measure
INSERT INTO units_of_measure (id, name, abbreviation) VALUES
(UUID(), 'Meter', 'm'),
(UUID(), 'Yard', 'yd'),
(UUID(), 'Centimeter', 'cm'),
(UUID(), 'Inch', 'in'),
(UUID(), 'Piece', 'pc'),
(UUID(), 'Square Meter', 'm²'),
(UUID(), 'Kilogram', 'kg'),
(UUID(), 'Gram', 'g');

-- Material Types
INSERT INTO material_types (id, name) VALUES
(UUID(), 'Fabric'),
(UUID(), 'Thread'),
(UUID(), 'Notions'),
(UUID(), 'Zipper'),
(UUID(), 'Button'),
(UUID(), 'Elastic'),
(UUID(), 'Interfacing'),
(UUID(), 'Batting');

-- Referrer Sources
INSERT INTO referrers (id, name, value) VALUES
(UUID(), 'Website', 'website'),
(UUID(), 'Facebook', 'facebook'),
(UUID(), 'Instagram', 'instagram'),
(UUID(), 'Word of Mouth', 'word_of_mouth'),
(UUID(), 'Google Search', 'google'),
(UUID(), 'Friend Referral', 'friend');

-- =============================================
-- CUSTOMERS
-- =============================================

INSERT INTO customers (id, name, country, county, city, postal_address, phone_number, email, referrer) VALUES
(UUID(), 'Maria Silva', 'Portugal', 'Lisboa', 'Lisboa', 'Rua das Flores, 123, 1200-123 Lisboa', '+351 912 345 678', 'maria.silva@email.com', 'facebook'),
(UUID(), 'João Santos', 'Portugal', 'Porto', 'Porto', 'Avenida dos Aliados, 45, 4000-056 Porto', '+351 918 765 432', 'joao.santos@email.com', 'instagram'),
(UUID(), 'Ana Costa', 'Portugal', 'Braga', 'Braga', 'Praça da República, 78, 4700-435 Braga', '+351 925 111 222', 'ana.costa@email.com', 'word_of_mouth'),
(UUID(), 'Pedro Oliveira', 'Portugal', 'Faro', 'Faro', 'Rua do Mar, 234, 8000-100 Faro', '+351 933 444 555', 'pedro.oliveira@email.com', 'website'),
(UUID(), 'Sofia Rodrigues', 'Portugal', 'Coimbra', 'Coimbra', 'Largo da Portagem, 12, 3000-337 Coimbra', '+351 917 888 999', 'sofia.rodrigues@email.com', 'google');

-- =============================================
-- MATERIALS INVENTORY
-- =============================================

INSERT INTO materials (id, name, type, unit_of_measure, length, width, quantity, unit_price) VALUES
(UUID(), 'Cotton Fabric - Floral Print', 'Fabric', 'Meter', '10.5', NULL, '15', '12.50'),
(UUID(), 'Linen Fabric - Natural', 'Fabric', 'Meter', '8.0', NULL, '10', '18.90'),
(UUID(), 'Silk Fabric - Blue', 'Fabric', 'Meter', '5.0', NULL, '5', '35.00'),
(UUID(), 'Canvas Fabric - Heavy Duty', 'Fabric', 'Meter', '12.0', NULL, '20', '15.75'),
(UUID(), 'Cotton Thread - White', 'Thread', 'Piece', NULL, NULL, '50', '2.50'),
(UUID(), 'Cotton Thread - Black', 'Thread', 'Piece', NULL, NULL, '45', '2.50'),
(UUID(), 'Polyester Thread - Assorted', 'Thread', 'Piece', NULL, NULL, '100', '1.99'),
(UUID(), 'Invisible Zipper - 20cm', 'Zipper', 'Piece', NULL, NULL, '30', '3.25'),
(UUID(), 'Metal Zipper - 30cm', 'Zipper', 'Piece', NULL, NULL, '25', '4.50'),
(UUID(), 'Wooden Buttons - 15mm', 'Button', 'Piece', NULL, NULL, '200', '0.50'),
(UUID(), 'Pearl Buttons - 10mm', 'Button', 'Piece', NULL, NULL, '150', '0.75'),
(UUID(), 'Elastic Band - 2cm', 'Elastic', 'Meter', '50.0', NULL, '30', '1.20'),
(UUID(), 'Fusible Interfacing', 'Interfacing', 'Meter', '15.0', NULL, '10', '5.50'),
(UUID(), 'Cotton Batting', 'Batting', 'Meter', '10.0', NULL, '8', '8.90');

-- =============================================
-- RECIPES
-- =============================================

-- Recipe 1: Summer Dress
SET @recipe1_id = UUID();
INSERT INTO recipes (id, name, description, instructions) VALUES
(@recipe1_id, 'Summer Dress', 'A beautiful floral summer dress perfect for warm days. Features a flowing skirt and adjustable straps.', '1. Cut fabric according to pattern pieces\n2. Sew bodice pieces together at side seams\n3. Attach the flowing skirt to the bodice\n4. Add adjustable straps and finish with hem\n5. Add decorative buttons as closure');

INSERT INTO recipe_materials (id, recipe_id, material_name, quantity, unit_of_measure) VALUES
(UUID(), @recipe1_id, 'Cotton Fabric - Floral Print', '3.0', 'Meter'),
(UUID(), @recipe1_id, 'Cotton Thread - White', '2', 'Piece'),
(UUID(), @recipe1_id, 'Elastic Band - 2cm', '0.5', 'Meter'),
(UUID(), @recipe1_id, 'Wooden Buttons - 15mm', '6', 'Piece');

-- Recipe 2: Tote Bag
SET @recipe2_id = UUID();
INSERT INTO recipes (id, name, description, instructions) VALUES
(@recipe2_id, 'Tote Bag', 'Sturdy canvas tote bag with inner pockets. Great for shopping or everyday use.', '1. Cut canvas pieces for body and handles\n2. Sew side seams with reinforced stitching\n3. Create and attach sturdy handles\n4. Reinforce stress points at handle attachment\n5. Add inner pockets if desired');

INSERT INTO recipe_materials (id, recipe_id, material_name, quantity, unit_of_measure) VALUES
(UUID(), @recipe2_id, 'Canvas Fabric - Heavy Duty', '1.5', 'Meter'),
(UUID(), @recipe2_id, 'Cotton Thread - Black', '1', 'Piece'),
(UUID(), @recipe2_id, 'Fusible Interfacing', '0.5', 'Meter');

-- Recipe 3: Quilted Pillowcase
SET @recipe3_id = UUID();
INSERT INTO recipes (id, name, description, instructions) VALUES
(@recipe3_id, 'Quilted Pillowcase', 'Decorative pillowcase with quilted pattern. Adds a cozy touch to any bedroom.', '1. Create quilt pattern layout\n2. Layer batting between fabrics\n3. Quilt layers together with decorative stitching\n4. Add zipper closure on one side\n5. Finish edges with binding');

INSERT INTO recipe_materials (id, recipe_id, material_name, quantity, unit_of_measure) VALUES
(UUID(), @recipe3_id, 'Cotton Fabric - Floral Print', '1.0', 'Meter'),
(UUID(), @recipe3_id, 'Linen Fabric - Natural', '1.0', 'Meter'),
(UUID(), @recipe3_id, 'Cotton Batting', '1.0', 'Meter'),
(UUID(), @recipe3_id, 'Invisible Zipper - 20cm', '1', 'Piece'),
(UUID(), @recipe3_id, 'Polyester Thread - Assorted', '2', 'Piece');

-- Recipe 4: Linen Apron
SET @recipe4_id = UUID();
INSERT INTO recipes (id, name, description, instructions) VALUES
(@recipe4_id, 'Linen Apron', 'Professional chef apron made from natural linen with adjustable neck strap and waist ties.', '1. Cut apron body and pocket pieces\n2. Attach pocket to front with reinforced stitching\n3. Create neck strap and waist ties\n4. Hem all edges neatly\n5. Attach straps securely');

INSERT INTO recipe_materials (id, recipe_id, material_name, quantity, unit_of_measure) VALUES
(UUID(), @recipe4_id, 'Linen Fabric - Natural', '1.5', 'Meter'),
(UUID(), @recipe4_id, 'Cotton Thread - Black', '1', 'Piece');

-- Recipe 5: Silk Scarf
SET @recipe5_id = UUID();
INSERT INTO recipes (id, name, description, instructions) VALUES
(@recipe5_id, 'Silk Scarf', 'Elegant hand-rolled silk scarf with delicate hem. Perfect accessory for any outfit.', '1. Cut silk fabric to desired scarf dimensions\n2. Mark hem allowance all around\n3. Hand-roll edges carefully\n4. Hand-stitch hem with invisible stitches\n5. Press gently with cool iron');

INSERT INTO recipe_materials (id, recipe_id, material_name, quantity, unit_of_measure) VALUES
(UUID(), @recipe5_id, 'Silk Fabric - Blue', '1.0', 'Meter'),
(UUID(), @recipe5_id, 'Polyester Thread - Assorted', '1', 'Piece');

-- =============================================
-- ORDERS
-- =============================================

-- Get customer IDs for orders
SET @customer1_id = (SELECT id FROM customers WHERE email = 'maria.silva@email.com');
SET @customer2_id = (SELECT id FROM customers WHERE email = 'joao.santos@email.com');
SET @customer3_id = (SELECT id FROM customers WHERE email = 'ana.costa@email.com');
SET @customer4_id = (SELECT id FROM customers WHERE email = 'pedro.oliveira@email.com');

-- Order 1: Maria Silva
SET @order1_id = UUID();
INSERT INTO orders (id, customer_id, order_number, order_date, order_deadline, shipment_date, shipment_type, payment_status, payment_type, discount, bill_number, total_amount) VALUES
(@order1_id, @customer1_id, 'ORD-2025-001', '2025-10-01', '2025-10-15', '2025-10-14', 'courier', 'paid', 'card', '0', 'BILL-001', '45.00');

INSERT INTO order_lines (id, order_id, recipe_name, quantity, unit_price, line_total) VALUES
(UUID(), @order1_id, 'Summer Dress', '1', '45.00', '45.00');

-- Order 2: João Santos (2 items)
SET @order2_id = UUID();
INSERT INTO orders (id, customer_id, order_number, order_date, order_deadline, shipment_date, shipment_type, payment_status, payment_type, discount, bill_number, total_amount) VALUES
(@order2_id, @customer2_id, 'ORD-2025-002', '2025-10-05', '2025-10-20', NULL, 'postal', 'pending', 'bank_transfer', '5', 'BILL-002', '66.50');

INSERT INTO order_lines (id, order_id, recipe_name, quantity, unit_price, line_total) VALUES
(UUID(), @order2_id, 'Tote Bag', '2', '25.00', '50.00'),
(UUID(), @order2_id, 'Quilted Pillowcase', '1', '20.00', '20.00');

-- Order 3: Ana Costa
SET @order3_id = UUID();
INSERT INTO orders (id, customer_id, order_number, order_date, order_deadline, shipment_date, shipment_type, payment_status, payment_type, discount, bill_number, total_amount) VALUES
(@order3_id, @customer3_id, 'ORD-2025-003', '2025-10-08', '2025-10-18', '2025-10-17', 'pickup', 'paid', 'cash', '10', 'BILL-003', '27.00');

INSERT INTO order_lines (id, order_id, recipe_name, quantity, unit_price, line_total) VALUES
(UUID(), @order3_id, 'Linen Apron', '1', '30.00', '30.00');

-- Order 4: Pedro Oliveira (Multiple items)
SET @order4_id = UUID();
INSERT INTO orders (id, customer_id, order_number, order_date, order_deadline, shipment_date, shipment_type, payment_status, payment_type, discount, bill_number, total_amount) VALUES
(@order4_id, @customer4_id, 'ORD-2025-004', '2025-10-10', '2025-10-25', NULL, 'courier', 'pending', 'card', '0', 'BILL-004', '115.00');

INSERT INTO order_lines (id, order_id, recipe_name, quantity, unit_price, line_total) VALUES
(UUID(), @order4_id, 'Summer Dress', '1', '45.00', '45.00'),
(UUID(), @order4_id, 'Silk Scarf', '2', '35.00', '70.00');

-- Order 5: Maria Silva (second order)
SET @order5_id = UUID();
INSERT INTO orders (id, customer_id, order_number, order_date, order_deadline, shipment_date, shipment_type, payment_status, payment_type, discount, bill_number, total_amount) VALUES
(@order5_id, @customer1_id, 'ORD-2025-005', '2025-10-12', '2025-10-22', NULL, 'postal', 'overdue', 'cash', '0', 'BILL-005', '60.00');

INSERT INTO order_lines (id, order_id, recipe_name, quantity, unit_price, line_total) VALUES
(UUID(), @order5_id, 'Quilted Pillowcase', '3', '20.00', '60.00');

-- =============================================
-- SUCCESS MESSAGE
-- =============================================

SELECT 'Test data inserted successfully!' as status,
       (SELECT COUNT(*) FROM customers) as customers_count,
       (SELECT COUNT(*) FROM materials) as materials_count,
       (SELECT COUNT(*) FROM recipes) as recipes_count,
       (SELECT COUNT(*) FROM orders) as orders_count,
       (SELECT COUNT(*) FROM units_of_measure) as units_count,
       (SELECT COUNT(*) FROM material_types) as types_count,
       (SELECT COUNT(*) FROM referrers) as referrers_count;
