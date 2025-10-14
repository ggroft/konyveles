import { eq, like, and } from "drizzle-orm";
import { db, isConnected } from "./db";
import * as schema from "@shared/schema";
import type {
  User, InsertUser,
  Customer, InsertCustomer,
  Recipe, InsertRecipe,
  RecipeMaterial, InsertRecipeMaterial,
  Material, InsertMaterial,
  Order, InsertOrder,
  OrderLine, InsertOrderLine,
  UnitOfMeasure, InsertUnitOfMeasure,
  MaterialType, InsertMaterialType,
  Referrer, InsertReferrer,
} from "@shared/schema";
import { config } from "./config";
import { MockStorage } from "./mock-storage";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Customer operations
  getAllCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined>;
  deleteCustomer(id: string): Promise<boolean>;

  // Recipe operations
  getAllRecipes(): Promise<Recipe[]>;
  getRecipe(id: string): Promise<Recipe | undefined>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  updateRecipe(id: string, recipe: Partial<InsertRecipe>): Promise<Recipe | undefined>;
  deleteRecipe(id: string): Promise<boolean>;

  // Recipe Materials operations
  getRecipeMaterials(recipeId: string): Promise<RecipeMaterial[]>;
  createRecipeMaterial(recipeMaterial: InsertRecipeMaterial): Promise<RecipeMaterial>;
  deleteRecipeMaterials(recipeId: string): Promise<boolean>;
  
  // Atomic recipe operations (with transaction)
  createRecipeWithMaterials(recipe: InsertRecipe, materials: Omit<InsertRecipeMaterial, 'recipeId'>[]): Promise<Recipe>;
  updateRecipeWithMaterials(id: string, recipe: Partial<InsertRecipe>, materials: Omit<InsertRecipeMaterial, 'recipeId'>[] | null): Promise<Recipe | undefined>;

  // Material operations
  getAllMaterials(): Promise<Material[]>;
  getMaterial(id: string): Promise<Material | undefined>;
  createMaterial(material: InsertMaterial): Promise<Material>;
  updateMaterial(id: string, material: Partial<InsertMaterial>): Promise<Material | undefined>;
  deleteMaterial(id: string): Promise<boolean>;

  // Order operations
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined>;
  deleteOrder(id: string): Promise<boolean>;

  // Order Line operations
  getOrderLines(orderId: string): Promise<OrderLine[]>;
  createOrderLine(orderLine: InsertOrderLine): Promise<OrderLine>;
  deleteOrderLines(orderId: string): Promise<boolean>;
  
  // Atomic order operations (with transaction)
  createOrderWithLines(order: InsertOrder, lineItems: Omit<InsertOrderLine, 'orderId'>[]): Promise<Order>;
  updateOrderWithLines(id: string, order: Partial<InsertOrder>, lineItems: Omit<InsertOrderLine, 'orderId'>[] | null): Promise<Order | undefined>;

  // Settings operations
  getAllUnitsOfMeasure(): Promise<UnitOfMeasure[]>;
  createUnitOfMeasure(unit: InsertUnitOfMeasure): Promise<UnitOfMeasure>;
  updateUnitOfMeasure(id: string, unit: Partial<InsertUnitOfMeasure>): Promise<UnitOfMeasure | undefined>;
  deleteUnitOfMeasure(id: string): Promise<boolean>;

  getAllMaterialTypes(): Promise<MaterialType[]>;
  createMaterialType(type: InsertMaterialType): Promise<MaterialType>;
  updateMaterialType(id: string, type: Partial<InsertMaterialType>): Promise<MaterialType | undefined>;
  deleteMaterialType(id: string): Promise<boolean>;

  getAllReferrers(): Promise<Referrer[]>;
  createReferrer(referrer: InsertReferrer): Promise<Referrer>;
  updateReferrer(id: string, referrer: Partial<InsertReferrer>): Promise<Referrer | undefined>;
  deleteReferrer(id: string): Promise<boolean>;
}

// MySQL Storage Implementation
export class MySQLStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    if (!db) throw new Error("Database not connected");
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!db) throw new Error("Database not connected");
    const [user] = await db.select().from(schema.users).where(eq(schema.users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    if (!db) throw new Error("Database not connected");
    const [newUser] = await db.insert(schema.users).values(user).$returningId();
    const created = await this.getUser(newUser.id);
    if (!created) throw new Error("Failed to create user");
    return created;
  }

  // Customer operations
  async getAllCustomers(): Promise<Customer[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.customers);
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    if (!db) throw new Error("Database not connected");
    const [customer] = await db.select().from(schema.customers).where(eq(schema.customers.id, id));
    return customer;
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    if (!db) throw new Error("Database not connected");
    const [newCustomer] = await db.insert(schema.customers).values(customer).$returningId();
    const created = await this.getCustomer(newCustomer.id);
    if (!created) throw new Error("Failed to create customer");
    return created;
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.customers).set(customer).where(eq(schema.customers.id, id));
    return await this.getCustomer(id);
  }

  async deleteCustomer(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.customers).where(eq(schema.customers.id, id));
    return true;
  }

  // Recipe operations
  async getAllRecipes(): Promise<Recipe[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.recipes);
  }

  async getRecipe(id: string): Promise<Recipe | undefined> {
    if (!db) throw new Error("Database not connected");
    const [recipe] = await db.select().from(schema.recipes).where(eq(schema.recipes.id, id));
    return recipe;
  }

  async createRecipe(recipe: InsertRecipe): Promise<Recipe> {
    if (!db) throw new Error("Database not connected");
    const [newRecipe] = await db.insert(schema.recipes).values(recipe).$returningId();
    const created = await this.getRecipe(newRecipe.id);
    if (!created) throw new Error("Failed to create recipe");
    return created;
  }

  async updateRecipe(id: string, recipe: Partial<InsertRecipe>): Promise<Recipe | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.recipes).set(recipe).where(eq(schema.recipes.id, id));
    return await this.getRecipe(id);
  }

  async deleteRecipe(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.recipes).where(eq(schema.recipes.id, id));
    return true;
  }

  // Recipe Materials operations
  async getRecipeMaterials(recipeId: string): Promise<RecipeMaterial[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.recipeMaterials).where(eq(schema.recipeMaterials.recipeId, recipeId));
  }

  async createRecipeMaterial(recipeMaterial: InsertRecipeMaterial): Promise<RecipeMaterial> {
    if (!db) throw new Error("Database not connected");
    const [newRecipeMaterial] = await db.insert(schema.recipeMaterials).values(recipeMaterial).$returningId();
    const [created] = await db.select().from(schema.recipeMaterials).where(eq(schema.recipeMaterials.id, newRecipeMaterial.id));
    if (!created) throw new Error("Failed to create recipe material");
    return created;
  }

  async deleteRecipeMaterials(recipeId: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.recipeMaterials).where(eq(schema.recipeMaterials.recipeId, recipeId));
    return true;
  }

  // Atomic recipe operations (with transaction)
  async createRecipeWithMaterials(recipe: InsertRecipe, materials: Omit<InsertRecipeMaterial, 'recipeId'>[]): Promise<Recipe> {
    if (!db) throw new Error("Database not connected");
    
    return await db.transaction(async (tx) => {
      // Create recipe
      const [newRecipe] = await tx.insert(schema.recipes).values(recipe).$returningId();
      const [created] = await tx.select().from(schema.recipes).where(eq(schema.recipes.id, newRecipe.id));
      if (!created) throw new Error("Failed to create recipe");
      
      // Create materials
      if (materials.length > 0) {
        const materialsWithRecipeId = materials.map(m => ({
          ...m,
          recipeId: created.id,
        }));
        await tx.insert(schema.recipeMaterials).values(materialsWithRecipeId);
      }
      
      return created;
    });
  }

  async updateRecipeWithMaterials(id: string, recipe: Partial<InsertRecipe>, materials: Omit<InsertRecipeMaterial, 'recipeId'>[] | null): Promise<Recipe | undefined> {
    if (!db) throw new Error("Database not connected");
    
    return await db.transaction(async (tx) => {
      // Update recipe
      await tx.update(schema.recipes).set(recipe).where(eq(schema.recipes.id, id));
      const [updated] = await tx.select().from(schema.recipes).where(eq(schema.recipes.id, id));
      if (!updated) return undefined;
      
      // Update materials if provided
      if (materials !== null) {
        // Delete existing materials
        await tx.delete(schema.recipeMaterials).where(eq(schema.recipeMaterials.recipeId, id));
        
        // Insert new materials
        if (materials.length > 0) {
          const materialsWithRecipeId = materials.map(m => ({
            ...m,
            recipeId: id,
          }));
          await tx.insert(schema.recipeMaterials).values(materialsWithRecipeId);
        }
      }
      
      return updated;
    });
  }

  // Material operations
  async getAllMaterials(): Promise<Material[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.materials);
  }

  async getMaterial(id: string): Promise<Material | undefined> {
    if (!db) throw new Error("Database not connected");
    const [material] = await db.select().from(schema.materials).where(eq(schema.materials.id, id));
    return material;
  }

  async createMaterial(material: InsertMaterial): Promise<Material> {
    if (!db) throw new Error("Database not connected");
    const [newMaterial] = await db.insert(schema.materials).values(material).$returningId();
    const created = await this.getMaterial(newMaterial.id);
    if (!created) throw new Error("Failed to create material");
    return created;
  }

  async updateMaterial(id: string, material: Partial<InsertMaterial>): Promise<Material | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.materials).set(material).where(eq(schema.materials.id, id));
    return await this.getMaterial(id);
  }

  async deleteMaterial(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.materials).where(eq(schema.materials.id, id));
    return true;
  }

  // Order operations
  async getAllOrders(): Promise<Order[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.orders);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    if (!db) throw new Error("Database not connected");
    const [order] = await db.select().from(schema.orders).where(eq(schema.orders.id, id));
    return order;
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.orders).where(eq(schema.orders.customerId, customerId));
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    if (!db) throw new Error("Database not connected");
    const [newOrder] = await db.insert(schema.orders).values(order).$returningId();
    const created = await this.getOrder(newOrder.id);
    if (!created) throw new Error("Failed to create order");
    return created;
  }

  async updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.orders).set(order).where(eq(schema.orders.id, id));
    return await this.getOrder(id);
  }

  async deleteOrder(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.orders).where(eq(schema.orders.id, id));
    return true;
  }

  // Order Line operations
  async getOrderLines(orderId: string): Promise<OrderLine[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.orderLines).where(eq(schema.orderLines.orderId, orderId));
  }

  async createOrderLine(orderLine: InsertOrderLine): Promise<OrderLine> {
    if (!db) throw new Error("Database not connected");
    const [newOrderLine] = await db.insert(schema.orderLines).values(orderLine).$returningId();
    const [created] = await db.select().from(schema.orderLines).where(eq(schema.orderLines.id, newOrderLine.id));
    if (!created) throw new Error("Failed to create order line");
    return created;
  }

  async deleteOrderLines(orderId: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.orderLines).where(eq(schema.orderLines.orderId, orderId));
    return true;
  }

  // Atomic order operations (with transaction)
  async createOrderWithLines(order: InsertOrder, lineItems: Omit<InsertOrderLine, 'orderId'>[]): Promise<Order> {
    if (!db) throw new Error("Database not connected");
    
    return await db.transaction(async (tx) => {
      // Create order
      const [newOrder] = await tx.insert(schema.orders).values(order).$returningId();
      const [created] = await tx.select().from(schema.orders).where(eq(schema.orders.id, newOrder.id));
      if (!created) throw new Error("Failed to create order");
      
      // Create line items
      if (lineItems.length > 0) {
        const linesWithOrderId = lineItems.map(line => ({
          ...line,
          orderId: created.id,
        }));
        await tx.insert(schema.orderLines).values(linesWithOrderId);
      }
      
      return created;
    });
  }

  async updateOrderWithLines(id: string, order: Partial<InsertOrder>, lineItems: Omit<InsertOrderLine, 'orderId'>[] | null): Promise<Order | undefined> {
    if (!db) throw new Error("Database not connected");
    
    return await db.transaction(async (tx) => {
      // Update order
      await tx.update(schema.orders).set(order).where(eq(schema.orders.id, id));
      const [updated] = await tx.select().from(schema.orders).where(eq(schema.orders.id, id));
      if (!updated) return undefined;
      
      // Update line items if provided
      if (lineItems !== null) {
        // Delete existing line items
        await tx.delete(schema.orderLines).where(eq(schema.orderLines.orderId, id));
        
        // Insert new line items
        if (lineItems.length > 0) {
          const linesWithOrderId = lineItems.map(line => ({
            ...line,
            orderId: id,
          }));
          await tx.insert(schema.orderLines).values(linesWithOrderId);
        }
      }
      
      return updated;
    });
  }

  // Settings operations
  async getAllUnitsOfMeasure(): Promise<UnitOfMeasure[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.unitsOfMeasure);
  }

  async createUnitOfMeasure(unit: InsertUnitOfMeasure): Promise<UnitOfMeasure> {
    if (!db) throw new Error("Database not connected");
    const [newUnit] = await db.insert(schema.unitsOfMeasure).values(unit).$returningId();
    const [created] = await db.select().from(schema.unitsOfMeasure).where(eq(schema.unitsOfMeasure.id, newUnit.id));
    if (!created) throw new Error("Failed to create unit of measure");
    return created;
  }

  async updateUnitOfMeasure(id: string, unit: Partial<InsertUnitOfMeasure>): Promise<UnitOfMeasure | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.unitsOfMeasure).set(unit).where(eq(schema.unitsOfMeasure.id, id));
    const [updated] = await db.select().from(schema.unitsOfMeasure).where(eq(schema.unitsOfMeasure.id, id));
    return updated;
  }

  async deleteUnitOfMeasure(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.unitsOfMeasure).where(eq(schema.unitsOfMeasure.id, id));
    return true;
  }

  async getAllMaterialTypes(): Promise<MaterialType[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.materialTypes);
  }

  async createMaterialType(type: InsertMaterialType): Promise<MaterialType> {
    if (!db) throw new Error("Database not connected");
    const [newType] = await db.insert(schema.materialTypes).values(type).$returningId();
    const [created] = await db.select().from(schema.materialTypes).where(eq(schema.materialTypes.id, newType.id));
    if (!created) throw new Error("Failed to create material type");
    return created;
  }

  async updateMaterialType(id: string, type: Partial<InsertMaterialType>): Promise<MaterialType | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.materialTypes).set(type).where(eq(schema.materialTypes.id, id));
    const [updated] = await db.select().from(schema.materialTypes).where(eq(schema.materialTypes.id, id));
    return updated;
  }

  async deleteMaterialType(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.materialTypes).where(eq(schema.materialTypes.id, id));
    return true;
  }

  async getAllReferrers(): Promise<Referrer[]> {
    if (!db) throw new Error("Database not connected");
    return await db.select().from(schema.referrers);
  }

  async createReferrer(referrer: InsertReferrer): Promise<Referrer> {
    if (!db) throw new Error("Database not connected");
    const [newReferrer] = await db.insert(schema.referrers).values(referrer).$returningId();
    const [created] = await db.select().from(schema.referrers).where(eq(schema.referrers.id, newReferrer.id));
    if (!created) throw new Error("Failed to create referrer");
    return created;
  }

  async updateReferrer(id: string, referrer: Partial<InsertReferrer>): Promise<Referrer | undefined> {
    if (!db) throw new Error("Database not connected");
    await db.update(schema.referrers).set(referrer).where(eq(schema.referrers.id, id));
    const [updated] = await db.select().from(schema.referrers).where(eq(schema.referrers.id, id));
    return updated;
  }

  async deleteReferrer(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not connected");
    await db.delete(schema.referrers).where(eq(schema.referrers.id, id));
    return true;
  }
}

// Export storage instance based on configuration
export const storage: IStorage = config.DATA_SOURCE === 'mysql' 
  ? new MySQLStorage() 
  : new MockStorage();
