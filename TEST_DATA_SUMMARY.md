# Test Data Summary

## What's Included in test_data.sql

This file populates your MySQL database with realistic sample data for testing and demonstration purposes.

### Admin Settings

**Units of Measure (8 items)**
- Meter (m)
- Yard (yd)
- Centimeter (cm)
- Inch (in)
- Piece (pc)
- Square Meter (m²)
- Kilogram (kg)
- Gram (g)

**Material Types (8 items)**
- Fabric
- Thread
- Notions
- Zipper
- Button
- Elastic
- Interfacing
- Batting

**Referrer Sources (6 items)**
- Website
- Facebook
- Instagram
- Word of Mouth
- Google Search
- Friend Referral

### Customers (5 Portuguese customers)

1. **Maria Silva** - Lisboa
   - Email: maria.silva@email.com
   - Phone: +351 912 345 678
   - Referrer: Facebook
   - Orders: 2 orders (ORD-2025-001, ORD-2025-005)

2. **João Santos** - Porto
   - Email: joao.santos@email.com
   - Phone: +351 918 765 432
   - Referrer: Instagram
   - Orders: 1 order (ORD-2025-002)

3. **Ana Costa** - Braga
   - Email: ana.costa@email.com
   - Phone: +351 925 111 222
   - Referrer: Word of Mouth
   - Orders: 1 order (ORD-2025-003)

4. **Pedro Oliveira** - Faro
   - Email: pedro.oliveira@email.com
   - Phone: +351 933 444 555
   - Referrer: Website
   - Orders: 1 order (ORD-2025-004)

5. **Sofia Rodrigues** - Coimbra
   - Email: sofia.rodrigues@email.com
   - Phone: +351 917 888 999
   - Referrer: Google Search
   - Orders: 0 orders

### Materials Inventory (14 items)

**Fabrics**
- Cotton Fabric - Floral Print: 15m @ €12.50/m
- Linen Fabric - Natural: 10m @ €18.90/m
- Silk Fabric - Blue: 5m @ €35.00/m
- Canvas Fabric - Heavy Duty: 20m @ €15.75/m

**Threads**
- Cotton Thread - White: 50 pieces @ €2.50
- Cotton Thread - Black: 45 pieces @ €2.50
- Polyester Thread - Assorted: 100 pieces @ €1.99

**Notions & Accessories**
- Invisible Zipper - 20cm: 30 pieces @ €3.25
- Metal Zipper - 30cm: 25 pieces @ €4.50
- Wooden Buttons - 15mm: 200 pieces @ €0.50
- Pearl Buttons - 10mm: 150 pieces @ €0.75
- Elastic Band - 2cm: 30m @ €1.20/m
- Fusible Interfacing: 10m @ €5.50/m
- Cotton Batting: 8m @ €8.90/m

### Recipes (5 projects)

1. **Summer Dress**
   - Floral cotton dress with adjustable straps
   - Materials: Cotton fabric, thread, elastic, buttons

2. **Tote Bag**
   - Sturdy canvas bag with inner pockets
   - Materials: Canvas, thread, interfacing

3. **Quilted Pillowcase**
   - Decorative quilted design with zipper
   - Materials: Cotton fabric, linen, batting, zipper, thread

4. **Linen Apron**
   - Professional chef apron with adjustable straps
   - Materials: Linen fabric, thread

5. **Silk Scarf**
   - Elegant hand-rolled silk accessory
   - Materials: Silk fabric, thread

### Orders (5 orders with different statuses)

1. **ORD-2025-001** - Maria Silva
   - 1x Summer Dress
   - Status: PAID (courier delivery, completed)
   - Total: €45.00

2. **ORD-2025-002** - João Santos
   - 2x Tote Bag, 1x Quilted Pillowcase
   - Status: PENDING (postal delivery, awaiting payment)
   - Total: €66.50 (5% discount applied)

3. **ORD-2025-003** - Ana Costa
   - 1x Linen Apron
   - Status: PAID (pickup, completed)
   - Total: €27.00 (10% discount applied)

4. **ORD-2025-004** - Pedro Oliveira
   - 1x Summer Dress, 2x Silk Scarf
   - Status: PENDING (courier delivery)
   - Total: €115.00

5. **ORD-2025-005** - Maria Silva
   - 3x Quilted Pillowcase
   - Status: OVERDUE (postal delivery, payment overdue)
   - Total: €60.00

## Payment Status Types

The test data includes examples of all payment statuses:
- ✅ **PAID** - Orders 1 and 3
- ⏳ **PENDING** - Orders 2 and 4
- ⚠️ **OVERDUE** - Order 5
- ❌ **CANCELLED** - None (you can add these manually)

## Shipment Types

All shipment types are represented:
- 🚚 **Courier** - Orders 1 and 4
- 📮 **Postal** - Orders 2 and 5
- 🏪 **Pickup** - Order 3

## How to Use

1. Run the database setup scripts first (see MYSQL_SETUP_INSTRUCTIONS.md)
2. Run the test data script:
   ```bash
   mysql -u recipe -p sewing_recipe < test_data.sql
   ```
3. Restart your application
4. You'll immediately see all the data in your application!

## Notes

- All prices are in Euros (€)
- Customer addresses and contact info are Portuguese (sample data)
- Order numbers follow format: ORD-YYYY-NNN
- Bill numbers follow format: BILL-NNN
- All UUIDs are automatically generated
- Dates are realistic (October 2025)
