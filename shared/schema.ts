import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export interface Order {
  id: string;
  customerId: string;
  orderNumber: string;
  orderDate: string;
  orderDeadline: string;
  shipmentDate?: string;
  shipmentType: "postal" | "courier" | "pickup";
  paymentStatus: "pending" | "paid" | "overdue" | "cancelled";
  discount: number;
  paymentType: "cash" | "card" | "bank_transfer" | "online";
  billNumber: string;
  referrer: string;
  totalAmount: number;
  lineItems: OrderLine[];
}

export interface OrderLine {
  id: string;
  orderId: string;
  recipeId: string;
  recipeName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}
