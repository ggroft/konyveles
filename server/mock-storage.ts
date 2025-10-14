/**
 * Mock Storage Implementation
 * In-memory storage for development and testing
 */

import type { IStorage } from "./storage";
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

// In-memory data stores
let users: User[] = [];
let customers: Customer[] = [];
let recipes: Recipe[] = [];
let recipeMaterials: RecipeMaterial[] = [];
let materials: Material[] = [];
let orders: Order[] = [];
let orderLines: OrderLine[] = [];
let unitsOfMeasure: UnitOfMeasure[] = [
  { id: "1", name: "Meters", abbreviation: "m", createdAt: new Date(), updatedAt: new Date() },
  { id: "2", name: "Centimeters", abbreviation: "cm", createdAt: new Date(), updatedAt: new Date() },
  { id: "3", name: "Yards", abbreviation: "yd", createdAt: new Date(), updatedAt: new Date() },
  { id: "4", name: "Pieces", abbreviation: "pcs", createdAt: new Date(), updatedAt: new Date() },
];
let materialTypes: MaterialType[] = [
  { id: "1", name: "Fabric", createdAt: new Date(), updatedAt: new Date() },
  { id: "2", name: "Thread", createdAt: new Date(), updatedAt: new Date() },
  { id: "3", name: "Buttons", createdAt: new Date(), updatedAt: new Date() },
  { id: "4", name: "Zipper", createdAt: new Date(), updatedAt: new Date() },
];
let referrers: Referrer[] = [
  { id: "1", name: "Facebook", value: "facebook", createdAt: new Date(), updatedAt: new Date() },
  { id: "2", name: "Instagram", value: "instagram", createdAt: new Date(), updatedAt: new Date() },
  { id: "3", name: "Website", value: "site", createdAt: new Date(), updatedAt: new Date() },
  { id: "4", name: "Referral", value: "referral", createdAt: new Date(), updatedAt: new Date() },
];

// Helper to generate IDs
const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

export class MockStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return users.find(u => u.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return users.find(u => u.username === username);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: generateId(),
      ...user,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    users.push(newUser);
    return newUser;
  }

  // Customer operations
  async getAllCustomers(): Promise<Customer[]> {
    return customers;
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return customers.find(c => c.id === id);
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const newCustomer: Customer = {
      id: generateId(),
      ...customer,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    customers.push(newCustomer);
    return newCustomer;
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined> {
    const index = customers.findIndex(c => c.id === id);
    if (index === -1) return undefined;
    customers[index] = { ...customers[index], ...customer, updatedAt: new Date() };
    return customers[index];
  }

  async deleteCustomer(id: string): Promise<boolean> {
    const index = customers.findIndex(c => c.id === id);
    if (index === -1) return false;
    customers.splice(index, 1);
    return true;
  }

  // Recipe operations
  async getAllRecipes(): Promise<Recipe[]> {
    return recipes;
  }

  async getRecipe(id: string): Promise<Recipe | undefined> {
    return recipes.find(r => r.id === id);
  }

  async createRecipe(recipe: InsertRecipe): Promise<Recipe> {
    const newRecipe: Recipe = {
      id: generateId(),
      ...recipe,
      imageUrl: recipe.imageUrl ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    recipes.push(newRecipe);
    return newRecipe;
  }

  async updateRecipe(id: string, recipe: Partial<InsertRecipe>): Promise<Recipe | undefined> {
    const index = recipes.findIndex(r => r.id === id);
    if (index === -1) return undefined;
    recipes[index] = { ...recipes[index], ...recipe, updatedAt: new Date() };
    return recipes[index];
  }

  async deleteRecipe(id: string): Promise<boolean> {
    const index = recipes.findIndex(r => r.id === id);
    if (index === -1) return false;
    recipes.splice(index, 1);
    // Also delete associated materials
    recipeMaterials = recipeMaterials.filter(rm => rm.recipeId !== id);
    return true;
  }

  // Recipe Materials operations
  async getRecipeMaterials(recipeId: string): Promise<RecipeMaterial[]> {
    return recipeMaterials.filter(rm => rm.recipeId === recipeId);
  }

  async createRecipeMaterial(recipeMaterial: InsertRecipeMaterial): Promise<RecipeMaterial> {
    const newRecipeMaterial: RecipeMaterial = {
      id: generateId(),
      ...recipeMaterial,
      createdAt: new Date(),
    };
    recipeMaterials.push(newRecipeMaterial);
    return newRecipeMaterial;
  }

  async deleteRecipeMaterials(recipeId: string): Promise<boolean> {
    recipeMaterials = recipeMaterials.filter(rm => rm.recipeId !== recipeId);
    return true;
  }

  // Atomic recipe operations
  async createRecipeWithMaterials(
    recipe: InsertRecipe,
    materials: Omit<InsertRecipeMaterial, 'recipeId'>[]
  ): Promise<Recipe> {
    const newRecipe = await this.createRecipe(recipe);
    for (const material of materials) {
      await this.createRecipeMaterial({ ...material, recipeId: newRecipe.id });
    }
    return newRecipe;
  }

  async updateRecipeWithMaterials(
    id: string,
    recipe: Partial<InsertRecipe>,
    materials: Omit<InsertRecipeMaterial, 'recipeId'>[] | null
  ): Promise<Recipe | undefined> {
    const updated = await this.updateRecipe(id, recipe);
    if (!updated) return undefined;
    
    if (materials !== null) {
      await this.deleteRecipeMaterials(id);
      for (const material of materials) {
        await this.createRecipeMaterial({ ...material, recipeId: id });
      }
    }
    return updated;
  }

  // Material operations
  async getAllMaterials(): Promise<Material[]> {
    return materials;
  }

  async getMaterial(id: string): Promise<Material | undefined> {
    return materials.find(m => m.id === id);
  }

  async createMaterial(material: InsertMaterial): Promise<Material> {
    const newMaterial: Material = {
      id: generateId(),
      ...material,
      length: material.length ?? null,
      width: material.width ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    materials.push(newMaterial);
    return newMaterial;
  }

  async updateMaterial(id: string, material: Partial<InsertMaterial>): Promise<Material | undefined> {
    const index = materials.findIndex(m => m.id === id);
    if (index === -1) return undefined;
    materials[index] = { ...materials[index], ...material, updatedAt: new Date() };
    return materials[index];
  }

  async deleteMaterial(id: string): Promise<boolean> {
    const index = materials.findIndex(m => m.id === id);
    if (index === -1) return false;
    materials.splice(index, 1);
    return true;
  }

  // Order operations
  async getAllOrders(): Promise<Order[]> {
    return orders;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return orders.find(o => o.id === id);
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return orders.filter(o => o.customerId === customerId);
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const newOrder: Order = {
      id: generateId(),
      ...order,
      shipmentType: order.shipmentType ?? 'postal',
      paymentStatus: order.paymentStatus ?? 'pending',
      paymentType: order.paymentType ?? 'cash',
      shipmentDate: order.shipmentDate ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    orders.push(newOrder);
    return newOrder;
  }

  async updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined> {
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return undefined;
    orders[index] = { ...orders[index], ...order, updatedAt: new Date() };
    return orders[index];
  }

  async deleteOrder(id: string): Promise<boolean> {
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return false;
    orders.splice(index, 1);
    // Also delete associated order lines
    orderLines = orderLines.filter(ol => ol.orderId !== id);
    return true;
  }

  // Order Line operations
  async getOrderLines(orderId: string): Promise<OrderLine[]> {
    return orderLines.filter(ol => ol.orderId === orderId);
  }

  async createOrderLine(orderLine: InsertOrderLine): Promise<OrderLine> {
    const newOrderLine: OrderLine = {
      id: generateId(),
      ...orderLine,
      createdAt: new Date(),
    };
    orderLines.push(newOrderLine);
    return newOrderLine;
  }

  async deleteOrderLines(orderId: string): Promise<boolean> {
    orderLines = orderLines.filter(ol => ol.orderId !== orderId);
    return true;
  }

  // Atomic order operations
  async createOrderWithLines(
    order: InsertOrder,
    lineItems: Omit<InsertOrderLine, 'orderId'>[]
  ): Promise<Order> {
    const newOrder = await this.createOrder(order);
    for (const lineItem of lineItems) {
      await this.createOrderLine({ ...lineItem, orderId: newOrder.id });
    }
    return newOrder;
  }

  async updateOrderWithLines(
    id: string,
    order: Partial<InsertOrder>,
    lineItems: Omit<InsertOrderLine, 'orderId'>[] | null
  ): Promise<Order | undefined> {
    const updated = await this.updateOrder(id, order);
    if (!updated) return undefined;
    
    if (lineItems !== null) {
      await this.deleteOrderLines(id);
      for (const lineItem of lineItems) {
        await this.createOrderLine({ ...lineItem, orderId: id });
      }
    }
    return updated;
  }

  // Settings operations - Units of Measure
  async getAllUnitsOfMeasure(): Promise<UnitOfMeasure[]> {
    return unitsOfMeasure;
  }

  async createUnitOfMeasure(unit: InsertUnitOfMeasure): Promise<UnitOfMeasure> {
    const newUnit: UnitOfMeasure = {
      id: generateId(),
      ...unit,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    unitsOfMeasure.push(newUnit);
    return newUnit;
  }

  async updateUnitOfMeasure(id: string, unit: Partial<InsertUnitOfMeasure>): Promise<UnitOfMeasure | undefined> {
    const index = unitsOfMeasure.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    unitsOfMeasure[index] = { ...unitsOfMeasure[index], ...unit, updatedAt: new Date() };
    return unitsOfMeasure[index];
  }

  async deleteUnitOfMeasure(id: string): Promise<boolean> {
    const index = unitsOfMeasure.findIndex(u => u.id === id);
    if (index === -1) return false;
    unitsOfMeasure.splice(index, 1);
    return true;
  }

  // Settings operations - Material Types
  async getAllMaterialTypes(): Promise<MaterialType[]> {
    return materialTypes;
  }

  async createMaterialType(type: InsertMaterialType): Promise<MaterialType> {
    const newType: MaterialType = {
      id: generateId(),
      ...type,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    materialTypes.push(newType);
    return newType;
  }

  async updateMaterialType(id: string, type: Partial<InsertMaterialType>): Promise<MaterialType | undefined> {
    const index = materialTypes.findIndex(t => t.id === id);
    if (index === -1) return undefined;
    materialTypes[index] = { ...materialTypes[index], ...type, updatedAt: new Date() };
    return materialTypes[index];
  }

  async deleteMaterialType(id: string): Promise<boolean> {
    const index = materialTypes.findIndex(t => t.id === id);
    if (index === -1) return false;
    materialTypes.splice(index, 1);
    return true;
  }

  // Settings operations - Referrers
  async getAllReferrers(): Promise<Referrer[]> {
    return referrers;
  }

  async createReferrer(referrer: InsertReferrer): Promise<Referrer> {
    const newReferrer: Referrer = {
      id: generateId(),
      ...referrer,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    referrers.push(newReferrer);
    return newReferrer;
  }

  async updateReferrer(id: string, referrer: Partial<InsertReferrer>): Promise<Referrer | undefined> {
    const index = referrers.findIndex(r => r.id === id);
    if (index === -1) return undefined;
    referrers[index] = { ...referrers[index], ...referrer, updatedAt: new Date() };
    return referrers[index];
  }

  async deleteReferrer(id: string): Promise<boolean> {
    const index = referrers.findIndex(r => r.id === id);
    if (index === -1) return false;
    referrers.splice(index, 1);
    return true;
  }
}
