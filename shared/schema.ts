import { mysqlTable, varchar, text, decimal, date, mysqlEnum, timestamp, int } from "drizzle-orm/mysql-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Helper for required decimal fields: accept number or numeric string, validate, convert to string
const decimalField = z.union([z.number(), z.string()])
  .refine((val) => {
    const num = typeof val === 'number' ? val : parseFloat(val);
    return !isNaN(num);
  }, { message: "Must be a valid number" })
  .transform((val) => {
    const num = typeof val === 'number' ? val : parseFloat(val);
    return num.toString();
  });

// Helper for optional decimal fields: accept number, numeric string, null, or undefined
// Validates that non-empty values are valid numbers, rejects invalid strings
const optionalDecimalField = z.union([z.number(), z.string(), z.null(), z.undefined()])
  .optional()
  .refine((val) => {
    // Allow truly absent values
    if (val === null || val === undefined || val === '') return true;
    // Validate that present values are valid numbers
    const num = typeof val === 'number' ? val : parseFloat(val);
    return !isNaN(num);
  }, { message: "Must be a valid number or empty" })
  .transform((val) => {
    // Convert absent values to undefined
    if (val === null || val === undefined || val === '') return undefined;
    // Convert valid numbers to strings
    const num = typeof val === 'number' ? val : parseFloat(val);
    return num.toString();
  });

// =============================================
// AUTHENTICATION TABLES
// =============================================

export const users = mysqlTable("users", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  username: varchar("username", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// =============================================
// SETTINGS TABLES
// =============================================

export const unitsOfMeasure = mysqlTable("units_of_measure", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 100 }).notNull(),
  abbreviation: varchar("abbreviation", { length: 20 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertUnitOfMeasureSchema = createInsertSchema(unitsOfMeasure).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUnitOfMeasure = z.infer<typeof insertUnitOfMeasureSchema>;
export type UnitOfMeasure = typeof unitsOfMeasure.$inferSelect;

export const materialTypes = mysqlTable("material_types", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertMaterialTypeSchema = createInsertSchema(materialTypes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertMaterialType = z.infer<typeof insertMaterialTypeSchema>;
export type MaterialType = typeof materialTypes.$inferSelect;

export const referrers = mysqlTable("referrers", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 100 }).notNull(),
  value: varchar("value", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertReferrerSchema = createInsertSchema(referrers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertReferrer = z.infer<typeof insertReferrerSchema>;
export type Referrer = typeof referrers.$inferSelect;

// =============================================
// CUSTOMER TABLES
// =============================================

export const customers = mysqlTable("customers", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  county: varchar("county", { length: 100 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  postalAddress: text("postal_address").notNull(),
  phoneNumber: varchar("phone_number", { length: 50 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  referrer: varchar("referrer", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertCustomerSchema = createInsertSchema(customers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Customer = typeof customers.$inferSelect;

// =============================================
// INVENTORY TABLES
// =============================================

export const materials = mysqlTable("materials", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  unitOfMeasure: varchar("unit_of_measure", { length: 50 }).notNull(),
  length: decimal("length", { precision: 10, scale: 2 }),
  width: decimal("width", { precision: 10, scale: 2 }),
  quantity: decimal("quantity", { precision: 10, scale: 2 }).notNull().default("0"),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull().default("0"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertMaterialSchema = createInsertSchema(materials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  length: optionalDecimalField,
  width: optionalDecimalField,
  quantity: decimalField,
  unitPrice: decimalField,
});

export type InsertMaterial = z.infer<typeof insertMaterialSchema>;
export type Material = typeof materials.$inferSelect;

// =============================================
// RECIPE TABLES
// =============================================

export const recipes = mysqlTable("recipes", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  instructions: text("instructions").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertRecipeSchema = createInsertSchema(recipes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertRecipe = z.infer<typeof insertRecipeSchema>;
export type Recipe = typeof recipes.$inferSelect;

export const recipeMaterials = mysqlTable("recipe_materials", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  recipeId: varchar("recipe_id", { length: 36 }).notNull(),
  materialName: varchar("material_name", { length: 255 }).notNull(),
  quantity: decimal("quantity", { precision: 10, scale: 2 }).notNull(),
  unitOfMeasure: varchar("unit_of_measure", { length: 50 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRecipeMaterialSchema = createInsertSchema(recipeMaterials).omit({
  id: true,
  createdAt: true,
}).extend({
  quantity: decimalField,
});

export type InsertRecipeMaterial = z.infer<typeof insertRecipeMaterialSchema>;
export type RecipeMaterial = typeof recipeMaterials.$inferSelect;

// =============================================
// ORDER TABLES
// =============================================

export const orders = mysqlTable("orders", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  customerId: varchar("customer_id", { length: 36 }).notNull(),
  orderNumber: varchar("order_number", { length: 100 }).notNull().unique(),
  orderDate: date("order_date").notNull(),
  orderDeadline: date("order_deadline").notNull(),
  shipmentDate: date("shipment_date"),
  shipmentType: mysqlEnum("shipment_type", ["postal", "courier", "pickup"]).notNull().default("postal"),
  paymentStatus: mysqlEnum("payment_status", ["pending", "paid", "overdue", "cancelled"]).notNull().default("pending"),
  paymentType: mysqlEnum("payment_type", ["cash", "card", "bank_transfer", "online"]).notNull().default("cash"),
  discount: decimal("discount", { precision: 5, scale: 2 }).notNull().default("0"),
  billNumber: varchar("bill_number", { length: 100 }).notNull(),
  referrer: varchar("referrer", { length: 100 }).notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull().default("0"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  discount: decimalField,
  totalAmount: decimalField,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export const orderLines = mysqlTable("order_lines", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  orderId: varchar("order_id", { length: 36 }).notNull(),
  recipeId: varchar("recipe_id", { length: 36 }).notNull(),
  recipeName: varchar("recipe_name", { length: 255 }).notNull(),
  quantity: int("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  lineTotal: decimal("line_total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOrderLineSchema = createInsertSchema(orderLines).omit({
  id: true,
  createdAt: true,
}).extend({
  unitPrice: decimalField,
  lineTotal: decimalField,
});

export type InsertOrderLine = z.infer<typeof insertOrderLineSchema>;
export type OrderLine = typeof orderLines.$inferSelect;

// =============================================
// RELATIONS
// =============================================

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(customers, {
    fields: [orders.customerId],
    references: [customers.id],
  }),
  orderLines: many(orderLines),
}));

export const orderLinesRelations = relations(orderLines, ({ one }) => ({
  order: one(orders, {
    fields: [orderLines.orderId],
    references: [orders.id],
  }),
}));

export const recipeMaterialsRelations = relations(recipeMaterials, ({ one }) => ({
  recipe: one(recipes, {
    fields: [recipeMaterials.recipeId],
    references: [recipes.id],
  }),
}));

export const recipesRelations = relations(recipes, ({ many }) => ({
  materials: many(recipeMaterials),
}));
