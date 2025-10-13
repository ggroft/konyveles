import { useState, useEffect } from "react";
import { X, Plus, Pencil, Trash2 } from "lucide-react";
import { useSettings } from "@/contexts/settings-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Order, OrderLine } from "@shared/schema";

interface Recipe {
  id: string;
  name: string;
  description: string;
  instructions: string;
  materials: any[];
  imageUrl?: string;
}

interface OrderFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Order;
  customerId: string;
  customerReferrer: string;
  recipes: Recipe[];
  onSubmit: (data: Omit<Order, "id">) => void;
}

export function OrderFormDialog({
  open,
  onOpenChange,
  initialData,
  customerId,
  customerReferrer,
  recipes,
  onSubmit,
}: OrderFormDialogProps) {
  const { referrers } = useSettings();
  const [orderNumber, setOrderNumber] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [orderDeadline, setOrderDeadline] = useState("");
  const [shipmentDate, setShipmentDate] = useState("");
  const [shipmentType, setShipmentType] = useState<Order["shipmentType"]>("postal");
  const [paymentStatus, setPaymentStatus] = useState<Order["paymentStatus"]>("pending");
  const [paymentType, setPaymentType] = useState<Order["paymentType"]>("cash");
  const [discount, setDiscount] = useState("0");
  const [billNumber, setBillNumber] = useState("");
  const [referrer, setReferrer] = useState("");
  const [lineItems, setLineItems] = useState<OrderLine[]>([]);

  const [showLineItemForm, setShowLineItemForm] = useState(false);
  const [editingLineItemIndex, setEditingLineItemIndex] = useState<number | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [recipeComboOpen, setRecipeComboOpen] = useState(false);

  useEffect(() => {
    if (open) {
      if (initialData) {
        setOrderNumber(initialData.orderNumber);
        // Handle Date objects from backend
        setOrderDate(typeof initialData.orderDate === 'string' ? initialData.orderDate : initialData.orderDate.toISOString().split("T")[0]);
        setOrderDeadline(typeof initialData.orderDeadline === 'string' ? initialData.orderDeadline : initialData.orderDeadline.toISOString().split("T")[0]);
        setShipmentDate(initialData.shipmentDate ? (typeof initialData.shipmentDate === 'string' ? initialData.shipmentDate : initialData.shipmentDate.toISOString().split("T")[0]) : "");
        setShipmentType(initialData.shipmentType);
        setPaymentStatus(initialData.paymentStatus);
        setPaymentType(initialData.paymentType);
        setDiscount(initialData.discount.toString());
        setBillNumber(initialData.billNumber);
        setReferrer(initialData.referrer);
        // Line items come from backend with lineItems property
        setLineItems((initialData as any).lineItems || []);
      } else {
        setOrderNumber("");
        setOrderDate(new Date().toISOString().split("T")[0]);
        setOrderDeadline("");
        setShipmentDate("");
        setShipmentType("postal");
        setPaymentStatus("pending");
        setPaymentType("cash");
        setDiscount("0");
        setBillNumber("");
        setReferrer(customerReferrer);
        setLineItems([]);
      }
      setShowLineItemForm(false);
      setEditingLineItemIndex(null);
    }
  }, [open, initialData, customerReferrer]);

  const handleRecipeSelect = (recipeId: string) => {
    const recipe = recipes.find((r) => r.id === recipeId);
    if (recipe) {
      setSelectedRecipeId(recipeId);
      // Calculate default price from recipe materials (simplified)
      const estimatedPrice = recipe.materials.reduce((sum, m) => sum + (m.quantity * 10), 0);
      setUnitPrice(estimatedPrice.toFixed(2));
    }
    setRecipeComboOpen(false);
  };

  const handleAddLineItem = () => {
    const recipe = recipes.find((r) => r.id === selectedRecipeId);
    if (recipe && quantity && unitPrice) {
      const qty = parseFloat(quantity);
      const price = parseFloat(unitPrice);
      const newLineItem: OrderLine = {
        id: Date.now().toString(),
        orderId: initialData?.id || "",
        recipeId: selectedRecipeId,
        recipeName: recipe.name,
        quantity: qty,
        unitPrice: price.toString(),
        lineTotal: (qty * price).toString(),
        createdAt: null,
      };

      if (editingLineItemIndex !== null) {
        const updatedLineItems = [...lineItems];
        updatedLineItems[editingLineItemIndex] = newLineItem;
        setLineItems(updatedLineItems);
      } else {
        setLineItems([...lineItems, newLineItem]);
      }

      resetLineItemForm();
    }
  };

  const resetLineItemForm = () => {
    setSelectedRecipeId("");
    setQuantity("");
    setUnitPrice("");
    setShowLineItemForm(false);
    setEditingLineItemIndex(null);
    setRecipeComboOpen(false);
  };

  const handleEditLineItem = (index: number) => {
    const item = lineItems[index];
    setSelectedRecipeId(item.recipeId);
    setQuantity(item.quantity.toString());
    // unitPrice is already a string from backend, ensure it's string
    setUnitPrice(String(item.unitPrice));
    setEditingLineItemIndex(index);
    setShowLineItemForm(true);
  };

  const handleDeleteLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    const subtotal = lineItems.reduce((sum, item) => sum + parseFloat(item.lineTotal), 0);
    const discountAmount = (subtotal * parseFloat(discount)) / 100;
    return subtotal - discountAmount;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      customerId,
      orderNumber,
      orderDate: orderDate as any, // Backend expects string date
      orderDeadline: orderDeadline as any, // Backend expects string date
      shipmentDate: (shipmentDate || undefined) as any, // Backend expects string date
      shipmentType,
      paymentStatus,
      paymentType,
      discount: parseFloat(discount),
      billNumber,
      referrer,
      totalAmount: calculateTotal(),
      lineItems,
    } as any);
    onOpenChange(false);
  };

  const getRecipeName = (recipeId: string) => {
    return recipes.find((r) => r.id === recipeId)?.name || "";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto" data-testid="dialog-order-form">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Order" : "Add New Order"}</DialogTitle>
          <DialogDescription>
            {initialData ? "Update order details and line items below." : "Create a new order by filling out the details and adding products."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="orderNumber">Order Number</Label>
                <Input
                  id="orderNumber"
                  placeholder="e.g., ORD-2024-001"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  required
                  data-testid="input-order-number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="billNumber">Bill Number</Label>
                <Input
                  id="billNumber"
                  placeholder="e.g., BILL-001"
                  value={billNumber}
                  onChange={(e) => setBillNumber(e.target.value)}
                  required
                  data-testid="input-bill-number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="orderDate">Order Date</Label>
                <Input
                  id="orderDate"
                  type="date"
                  value={orderDate}
                  onChange={(e) => setOrderDate(e.target.value)}
                  required
                  data-testid="input-order-date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="orderDeadline">Order Deadline</Label>
                <Input
                  id="orderDeadline"
                  type="date"
                  value={orderDeadline}
                  onChange={(e) => setOrderDeadline(e.target.value)}
                  required
                  data-testid="input-order-deadline"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipmentDate">Shipment Date (Optional)</Label>
                <Input
                  id="shipmentDate"
                  type="date"
                  value={shipmentDate}
                  onChange={(e) => setShipmentDate(e.target.value)}
                  data-testid="input-shipment-date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipmentType">Shipment Type</Label>
                <Select value={shipmentType} onValueChange={(value: Order["shipmentType"]) => setShipmentType(value)}>
                  <SelectTrigger id="shipmentType" data-testid="select-shipment-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="postal">Postal</SelectItem>
                    <SelectItem value="courier">Courier</SelectItem>
                    <SelectItem value="pickup">Pickup</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentStatus">Payment Status</Label>
                <Select value={paymentStatus} onValueChange={(value: Order["paymentStatus"]) => setPaymentStatus(value)}>
                  <SelectTrigger id="paymentStatus" data-testid="select-payment-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentType">Payment Type</Label>
                <Select value={paymentType} onValueChange={(value: Order["paymentType"]) => setPaymentType(value)}>
                  <SelectTrigger id="paymentType" data-testid="select-payment-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="discount">Discount (%)</Label>
                <Input
                  id="discount"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  required
                  data-testid="input-discount"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="referrer">Referrer</Label>
                <Select value={referrer} onValueChange={setReferrer}>
                  <SelectTrigger id="referrer" data-testid="select-order-referrer">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {referrers.map((ref) => (
                      <SelectItem key={ref.id} value={ref.value}>
                        {ref.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Order Products</h3>
                {!showLineItemForm && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowLineItemForm(true)}
                    data-testid="button-add-product"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                )}
              </div>

              {showLineItemForm && (
                <div className="p-4 border rounded-md space-y-4 bg-muted/20">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Recipe/Product</Label>
                      <Popover open={recipeComboOpen} onOpenChange={setRecipeComboOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className="w-full justify-between"
                            data-testid="button-select-recipe"
                          >
                            {selectedRecipeId ? getRecipeName(selectedRecipeId) : "Select recipe..."}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-full p-0">
                          <Command>
                            <CommandInput placeholder="Search recipes..." />
                            <CommandEmpty>No recipe found.</CommandEmpty>
                            <CommandGroup>
                              {recipes.map((recipe) => (
                                <CommandItem
                                  key={recipe.id}
                                  onSelect={() => handleRecipeSelect(recipe.id)}
                                  data-testid={`option-recipe-${recipe.id}`}
                                >
                                  {recipe.name}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        data-testid="input-line-item-quantity"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="unitPrice">Unit Price</Label>
                      <Input
                        id="unitPrice"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={unitPrice}
                        onChange={(e) => setUnitPrice(e.target.value)}
                        data-testid="input-unit-price"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="button"
                      onClick={handleAddLineItem}
                      disabled={!selectedRecipeId || !quantity || !unitPrice}
                      data-testid="button-save-line-item"
                    >
                      {editingLineItemIndex !== null ? "Update Product" : "Add Product"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetLineItemForm}
                      data-testid="button-cancel-line-item"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {lineItems.length > 0 ? (
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead className="text-right">Quantity</TableHead>
                        <TableHead className="text-right">Unit Price</TableHead>
                        <TableHead className="text-right">Line Total</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lineItems.map((item, index) => (
                        <TableRow key={item.id} data-testid={`row-line-item-${index}`}>
                          <TableCell className="font-medium">{item.recipeName}</TableCell>
                          <TableCell className="text-right">{item.quantity}</TableCell>
                          <TableCell className="text-right">${parseFloat(item.unitPrice).toFixed(2)}</TableCell>
                          <TableCell className="text-right font-medium">${parseFloat(item.lineTotal).toFixed(2)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => handleEditLineItem(index)}
                                data-testid={`button-edit-line-item-${index}`}
                              >
                                <Pencil className="h-3 w-3" />
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteLineItem(index)}
                                data-testid={`button-delete-line-item-${index}`}
                              >
                                <Trash2 className="h-3 w-3 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground border rounded-md" data-testid="text-no-line-items">
                  No products added yet. Click "Add Product" to get started.
                </div>
              )}

              <div className="flex justify-end gap-4 pt-4 border-t">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Subtotal:</div>
                  <div className="text-lg font-medium">
                    ${lineItems.reduce((sum, item) => sum + parseFloat(item.lineTotal), 0).toFixed(2)}
                  </div>
                </div>
                {parseFloat(discount) > 0 && (
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Discount ({discount}%):</div>
                    <div className="text-lg font-medium text-destructive">
                      -${((lineItems.reduce((sum, item) => sum + parseFloat(item.lineTotal), 0) * parseFloat(discount)) / 100).toFixed(2)}
                    </div>
                  </div>
                )}
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Total Amount:</div>
                  <div className="text-2xl font-bold" data-testid="text-order-total">
                    ${calculateTotal().toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-order">
                Cancel
              </Button>
              <Button type="submit" disabled={lineItems.length === 0} data-testid="button-submit-order">
                {initialData ? "Update Order" : "Create Order"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
