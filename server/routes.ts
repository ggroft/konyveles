import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertCustomerSchema,
  insertRecipeSchema,
  insertRecipeMaterialSchema,
  insertMaterialSchema,
  insertOrderSchema,
  insertOrderLineSchema,
  insertUnitOfMeasureSchema,
  insertMaterialTypeSchema,
  insertReferrerSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // =============================================
  // CUSTOMER ROUTES
  // =============================================

  app.get("/api/customers", async (req: Request, res: Response) => {
    try {
      const customers = await storage.getAllCustomers();
      res.json(customers);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/customers/:id", async (req: Request, res: Response) => {
    try {
      const customer = await storage.getCustomer(req.params.id);
      if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      res.json(customer);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/customers", async (req: Request, res: Response) => {
    try {
      const validatedData = insertCustomerSchema.parse(req.body);
      const customer = await storage.createCustomer(validatedData);
      res.status(201).json(customer);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/customers/:id", async (req: Request, res: Response) => {
    try {
      const validatedData = insertCustomerSchema.partial().parse(req.body);
      const customer = await storage.updateCustomer(req.params.id, validatedData);
      if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      res.json(customer);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/customers/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteCustomer(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // =============================================
  // RECIPE ROUTES
  // =============================================

  app.get("/api/recipes", async (req: Request, res: Response) => {
    try {
      const recipes = await storage.getAllRecipes();
      // Get materials for each recipe
      const recipesWithMaterials = await Promise.all(
        recipes.map(async (recipe) => {
          const materials = await storage.getRecipeMaterials(recipe.id);
          return {
            ...recipe,
            materials: materials.map(m => ({
              materialName: m.materialName,
              quantity: parseFloat(m.quantity),
              unitOfMeasure: m.unitOfMeasure,
            })),
          };
        })
      );
      res.json(recipesWithMaterials);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/recipes/:id", async (req: Request, res: Response) => {
    try {
      const recipe = await storage.getRecipe(req.params.id);
      if (!recipe) {
        return res.status(404).json({ message: "Recipe not found" });
      }
      const materials = await storage.getRecipeMaterials(recipe.id);
      res.json({
        ...recipe,
        materials: materials.map(m => ({
          materialName: m.materialName,
          quantity: parseFloat(m.quantity),
          unitOfMeasure: m.unitOfMeasure,
        })),
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/recipes", async (req: Request, res: Response) => {
    try {
      const { materials, ...recipeData } = req.body;
      
      // Validate nested data is array if present
      if (materials !== undefined && !Array.isArray(materials)) {
        return res.status(400).json({ message: "materials must be an array" });
      }
      
      // Validate all data before creating anything
      const validatedRecipe = insertRecipeSchema.parse(recipeData);
      const validatedMaterials = materials && Array.isArray(materials) 
        ? materials.map((material: any) => 
            insertRecipeMaterialSchema.omit({ recipeId: true }).parse(material)
          )
        : [];
      
      // Use transactional method to create recipe and materials atomically
      const recipe = await storage.createRecipeWithMaterials(validatedRecipe, validatedMaterials);

      const recipeMaterials = await storage.getRecipeMaterials(recipe.id);
      res.status(201).json({
        ...recipe,
        materials: recipeMaterials.map(m => ({
          materialName: m.materialName,
          quantity: parseFloat(m.quantity),
          unitOfMeasure: m.unitOfMeasure,
        })),
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/recipes/:id", async (req: Request, res: Response) => {
    try {
      const { materials, ...recipeData } = req.body;
      
      // Validate nested data is array if present
      if (materials !== undefined && !Array.isArray(materials)) {
        return res.status(400).json({ message: "materials must be an array" });
      }
      
      // Validate all data before updating anything
      const validatedRecipe = insertRecipeSchema.partial().parse(recipeData);
      const validatedMaterials = materials && Array.isArray(materials)
        ? materials.map((material: any) => 
            insertRecipeMaterialSchema.omit({ recipeId: true }).parse(material)
          )
        : null;
      
      // Use transactional method to update recipe and materials atomically
      const recipe = await storage.updateRecipeWithMaterials(req.params.id, validatedRecipe, validatedMaterials);
      if (!recipe) {
        return res.status(404).json({ message: "Recipe not found" });
      }

      const recipeMaterials = await storage.getRecipeMaterials(req.params.id);
      res.json({
        ...recipe,
        materials: recipeMaterials.map(m => ({
          materialName: m.materialName,
          quantity: parseFloat(m.quantity),
          unitOfMeasure: m.unitOfMeasure,
        })),
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/recipes/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteRecipe(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // =============================================
  // MATERIAL ROUTES
  // =============================================

  app.get("/api/materials", async (req: Request, res: Response) => {
    try {
      const materials = await storage.getAllMaterials();
      // Convert decimal strings to numbers for frontend
      const formattedMaterials = materials.map(m => ({
        ...m,
        length: m.length ? parseFloat(m.length) : undefined,
        width: m.width ? parseFloat(m.width) : undefined,
        quantity: parseFloat(m.quantity),
        unitPrice: parseFloat(m.unitPrice),
      }));
      res.json(formattedMaterials);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/materials/:id", async (req: Request, res: Response) => {
    try {
      const material = await storage.getMaterial(req.params.id);
      if (!material) {
        return res.status(404).json({ message: "Material not found" });
      }
      res.json({
        ...material,
        length: material.length ? parseFloat(material.length) : undefined,
        width: material.width ? parseFloat(material.width) : undefined,
        quantity: parseFloat(material.quantity),
        unitPrice: parseFloat(material.unitPrice),
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/materials", async (req: Request, res: Response) => {
    try {
      const validatedData = insertMaterialSchema.parse(req.body);
      const material = await storage.createMaterial(validatedData);
      res.status(201).json({
        ...material,
        length: material.length ? parseFloat(material.length) : undefined,
        width: material.width ? parseFloat(material.width) : undefined,
        quantity: parseFloat(material.quantity),
        unitPrice: parseFloat(material.unitPrice),
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/materials/:id", async (req: Request, res: Response) => {
    try {
      const validatedData = insertMaterialSchema.partial().parse(req.body);
      const material = await storage.updateMaterial(req.params.id, validatedData);
      if (!material) {
        return res.status(404).json({ message: "Material not found" });
      }
      res.json({
        ...material,
        length: material.length ? parseFloat(material.length) : undefined,
        width: material.width ? parseFloat(material.width) : undefined,
        quantity: parseFloat(material.quantity),
        unitPrice: parseFloat(material.unitPrice),
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/materials/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteMaterial(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // =============================================
  // ORDER ROUTES
  // =============================================

  app.get("/api/orders", async (req: Request, res: Response) => {
    try {
      const orders = await storage.getAllOrders();
      // Get line items for each order
      const ordersWithLineItems = await Promise.all(
        orders.map(async (order) => {
          const lineItems = await storage.getOrderLines(order.id);
          return {
            ...order,
            orderDate: order.orderDate.toISOString().split('T')[0],
            orderDeadline: order.orderDeadline.toISOString().split('T')[0],
            shipmentDate: order.shipmentDate?.toISOString().split('T')[0],
            discount: parseFloat(order.discount),
            totalAmount: parseFloat(order.totalAmount),
            lineItems: lineItems.map(l => ({
              ...l,
              unitPrice: parseFloat(l.unitPrice),
              lineTotal: parseFloat(l.lineTotal),
            })),
          };
        })
      );
      res.json(ordersWithLineItems);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/orders/customer/:customerId", async (req: Request, res: Response) => {
    try {
      const orders = await storage.getOrdersByCustomer(req.params.customerId);
      const ordersWithLineItems = await Promise.all(
        orders.map(async (order) => {
          const lineItems = await storage.getOrderLines(order.id);
          return {
            ...order,
            orderDate: order.orderDate.toISOString().split('T')[0],
            orderDeadline: order.orderDeadline.toISOString().split('T')[0],
            shipmentDate: order.shipmentDate?.toISOString().split('T')[0],
            discount: parseFloat(order.discount),
            totalAmount: parseFloat(order.totalAmount),
            lineItems: lineItems.map(l => ({
              ...l,
              unitPrice: parseFloat(l.unitPrice),
              lineTotal: parseFloat(l.lineTotal),
            })),
          };
        })
      );
      res.json(ordersWithLineItems);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/orders/:id", async (req: Request, res: Response) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      const lineItems = await storage.getOrderLines(order.id);
      res.json({
        ...order,
        orderDate: order.orderDate.toISOString().split('T')[0],
        orderDeadline: order.orderDeadline.toISOString().split('T')[0],
        shipmentDate: order.shipmentDate?.toISOString().split('T')[0],
        discount: parseFloat(order.discount),
        totalAmount: parseFloat(order.totalAmount),
        lineItems: lineItems.map(l => ({
          ...l,
          unitPrice: parseFloat(l.unitPrice),
          lineTotal: parseFloat(l.lineTotal),
        })),
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/orders", async (req: Request, res: Response) => {
    try {
      const { lineItems, ...orderData } = req.body;
      
      // Validate nested data is array if present
      if (lineItems !== undefined && !Array.isArray(lineItems)) {
        return res.status(400).json({ message: "lineItems must be an array" });
      }
      
      // Validate all data before creating anything
      const validatedOrder = insertOrderSchema.parse(orderData);
      const validatedLineItems = lineItems && Array.isArray(lineItems)
        ? lineItems.map((item: any) =>
            insertOrderLineSchema.omit({ orderId: true }).parse(item)
          )
        : [];
      
      // Use transactional method to create order and line items atomically
      const order = await storage.createOrderWithLines(validatedOrder, validatedLineItems);

      const orderLineItems = await storage.getOrderLines(order.id);
      res.status(201).json({
        ...order,
        orderDate: order.orderDate.toISOString().split('T')[0],
        orderDeadline: order.orderDeadline.toISOString().split('T')[0],
        shipmentDate: order.shipmentDate?.toISOString().split('T')[0],
        discount: parseFloat(order.discount),
        totalAmount: parseFloat(order.totalAmount),
        lineItems: orderLineItems.map(l => ({
          ...l,
          unitPrice: parseFloat(l.unitPrice),
          lineTotal: parseFloat(l.lineTotal),
        })),
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/orders/:id", async (req: Request, res: Response) => {
    try {
      const { lineItems, ...orderData } = req.body;
      
      // Validate nested data is array if present
      if (lineItems !== undefined && !Array.isArray(lineItems)) {
        return res.status(400).json({ message: "lineItems must be an array" });
      }
      
      // Validate all data before updating anything
      const validatedOrder = insertOrderSchema.partial().parse(orderData);
      const validatedLineItems = lineItems && Array.isArray(lineItems)
        ? lineItems.map((item: any) =>
            insertOrderLineSchema.omit({ orderId: true }).parse(item)
          )
        : null;
      
      // Use transactional method to update order and line items atomically
      const order = await storage.updateOrderWithLines(req.params.id, validatedOrder, validatedLineItems);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      const orderLineItems = await storage.getOrderLines(req.params.id);
      res.json({
        ...order,
        orderDate: order.orderDate.toISOString().split('T')[0],
        orderDeadline: order.orderDeadline.toISOString().split('T')[0],
        shipmentDate: order.shipmentDate?.toISOString().split('T')[0],
        discount: parseFloat(order.discount),
        totalAmount: parseFloat(order.totalAmount),
        lineItems: orderLineItems.map(l => ({
          ...l,
          unitPrice: parseFloat(l.unitPrice),
          lineTotal: parseFloat(l.lineTotal),
        })),
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/orders/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteOrder(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // =============================================
  // SETTINGS ROUTES
  // =============================================

  // Units of Measure
  app.get("/api/settings/units-of-measure", async (req: Request, res: Response) => {
    try {
      const units = await storage.getAllUnitsOfMeasure();
      res.json(units);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/settings/units-of-measure", async (req: Request, res: Response) => {
    try {
      const validatedData = insertUnitOfMeasureSchema.parse(req.body);
      const unit = await storage.createUnitOfMeasure(validatedData);
      res.status(201).json(unit);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/settings/units-of-measure/:id", async (req: Request, res: Response) => {
    try {
      const validatedData = insertUnitOfMeasureSchema.partial().parse(req.body);
      const unit = await storage.updateUnitOfMeasure(req.params.id, validatedData);
      if (!unit) {
        return res.status(404).json({ message: "Unit of measure not found" });
      }
      res.json(unit);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/settings/units-of-measure/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteUnitOfMeasure(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Material Types
  app.get("/api/settings/material-types", async (req: Request, res: Response) => {
    try {
      const types = await storage.getAllMaterialTypes();
      res.json(types);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/settings/material-types", async (req: Request, res: Response) => {
    try {
      const validatedData = insertMaterialTypeSchema.parse(req.body);
      const type = await storage.createMaterialType(validatedData);
      res.status(201).json(type);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/settings/material-types/:id", async (req: Request, res: Response) => {
    try {
      const validatedData = insertMaterialTypeSchema.partial().parse(req.body);
      const type = await storage.updateMaterialType(req.params.id, validatedData);
      if (!type) {
        return res.status(404).json({ message: "Material type not found" });
      }
      res.json(type);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/settings/material-types/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteMaterialType(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Referrers
  app.get("/api/settings/referrers", async (req: Request, res: Response) => {
    try {
      const referrers = await storage.getAllReferrers();
      res.json(referrers);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/settings/referrers", async (req: Request, res: Response) => {
    try {
      const validatedData = insertReferrerSchema.parse(req.body);
      const referrer = await storage.createReferrer(validatedData);
      res.status(201).json(referrer);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/settings/referrers/:id", async (req: Request, res: Response) => {
    try {
      const validatedData = insertReferrerSchema.partial().parse(req.body);
      const referrer = await storage.updateReferrer(req.params.id, validatedData);
      if (!referrer) {
        return res.status(404).json({ message: "Referrer not found" });
      }
      res.json(referrer);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/settings/referrers/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteReferrer(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
