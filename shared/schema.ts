import { mysqlTable, varchar, text } from "drizzle-orm/mysql-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = mysqlTable("users", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  username: varchar("username", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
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
