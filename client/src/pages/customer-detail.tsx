import { useState, Fragment } from "react";
import { useRoute, useLocation } from "wouter";
import { ArrowLeft, Plus, Pencil, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Order, OrderLine } from "@shared/schema";
import { useCustomers } from "@/contexts/customer-context";
import { useSettings } from "@/contexts/settings-context";
import { OrderFormDialog } from "@/components/order-form-dialog";

// Extended Order type with line items
type OrderWithLineItems = Order & {
  lineItems: OrderLine[];
};

// Mock recipes for order products
const mockRecipes = [
  {
    id: "1",
    name: "Summer Dress",
    description: "Light and breezy summer dress",
    instructions: "...",
    materials: [],
  },
  {
    id: "2",
    name: "Tote Bag",
    description: "Sturdy canvas tote bag",
    instructions: "...",
    materials: [],
  },
  {
    id: "3",
    name: "Cushion Cover",
    description: "Decorative cushion cover",
    instructions: "...",
    materials: [],
  },
];

export default function CustomerDetailPage() {
  const [, params] = useRoute("/customers/:id");
  const [, setLocation] = useLocation();
  const { getCustomerById, getOrdersByCustomerId, addOrder, updateOrder, deleteOrder } = useCustomers();
  const { referrers } = useSettings();
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<OrderWithLineItems | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const customerId = params?.id;

  const customer = customerId ? getCustomerById(customerId) : undefined;
  const customerOrders = customerId ? getOrdersByCustomerId(customerId) as OrderWithLineItems[] : [];

  if (!customer) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Customer Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The customer you're looking for doesn't exist.
          </p>
          <Button onClick={() => setLocation("/customers")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Customers
          </Button>
        </div>
      </div>
    );
  }

  const getPaymentStatusVariant = (status: Order["paymentStatus"]) => {
    switch (status) {
      case "paid":
        return "default";
      case "pending":
        return "secondary";
      case "overdue":
        return "destructive";
      case "cancelled":
        return "outline";
      default:
        return "outline";
    }
  };

  const getPaymentStatusLabel = (status: Order["paymentStatus"]) => {
    switch (status) {
      case "paid":
        return "Paid";
      case "pending":
        return "Pending";
      case "overdue":
        return "Overdue";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  const getShipmentTypeLabel = (type: Order["shipmentType"]) => {
    switch (type) {
      case "postal":
        return "Postal";
      case "courier":
        return "Courier";
      case "pickup":
        return "Pickup";
      default:
        return type;
    }
  };

  const getPaymentTypeLabel = (type: Order["paymentType"]) => {
    switch (type) {
      case "cash":
        return "Cash";
      case "card":
        return "Card";
      case "bank_transfer":
        return "Bank Transfer";
      case "online":
        return "Online";
      default:
        return type;
    }
  };

  const formatDate = (date?: string | Date | null) => {
    if (!date) return "-";
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getReferrerLabel = (referrerValue: string) => {
    const referrer = referrers.find((r) => r.value === referrerValue);
    return referrer?.name || referrerValue;
  };

  const handleAddOrder = (orderData: Omit<Order, "id">) => {
    addOrder(orderData);
    setIsOrderFormOpen(false);
    console.log("Order added:", orderData);
  };

  const handleEditOrder = (order: OrderWithLineItems) => {
    setEditingOrder(order);
    setIsOrderFormOpen(true);
  };

  const handleUpdateOrder = (orderData: Omit<Order, "id">) => {
    if (editingOrder) {
      updateOrder(editingOrder.id, orderData);
      setEditingOrder(null);
      setIsOrderFormOpen(false);
      console.log("Order updated:", orderData);
    }
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm("Are you sure you want to delete this order?")) {
      deleteOrder(orderId);
      console.log("Order deleted:", orderId);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-7xl">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/customers")}
            data-testid="button-back-to-customers"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-customer-name">
            {customer.name}
          </h1>
          <p className="text-muted-foreground">Customer Details & Order History</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium" data-testid="text-customer-email">{customer.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium" data-testid="text-customer-phone">{customer.phoneNumber}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Address</p>
                <p className="font-medium" data-testid="text-customer-address">{customer.postalAddress}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium" data-testid="text-customer-location">
                  {customer.city}, {customer.county}, {customer.country}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle>Order History</CardTitle>
            <Button
              size="sm"
              onClick={() => {
                setEditingOrder(null);
                setIsOrderFormOpen(true);
              }}
              data-testid="button-add-order"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Order
            </Button>
          </CardHeader>
          <CardContent>
            {customerOrders.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-no-orders">
                No orders found for this customer.
              </div>
            ) : (
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-8"></TableHead>
                      <TableHead>Order Number</TableHead>
                      <TableHead>Order Date</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead>Shipment Date</TableHead>
                      <TableHead>Shipment Type</TableHead>
                      <TableHead>Payment Status</TableHead>
                      <TableHead>Payment Type</TableHead>
                      <TableHead>Discount</TableHead>
                      <TableHead>Referrer</TableHead>
                      <TableHead>Bill Number</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customerOrders.map((order) => {
                      const isExpanded = expandedOrderId === order.id;
                      return (
                        <Fragment key={order.id}>
                          <TableRow 
                            data-testid={`row-order-${order.id}`}
                            className="hover-elevate cursor-pointer"
                            onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                          >
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                data-testid={`button-expand-order-${order.id}`}
                              >
                                {isExpanded ? (
                                  <ChevronDown className="h-4 w-4" />
                                ) : (
                                  <ChevronRight className="h-4 w-4" />
                                )}
                              </Button>
                            </TableCell>
                            <TableCell className="font-medium" data-testid={`text-order-number-${order.id}`}>
                              {order.orderNumber}
                            </TableCell>
                            <TableCell data-testid={`text-order-date-${order.id}`}>
                              {formatDate(order.orderDate)}
                            </TableCell>
                            <TableCell data-testid={`text-order-deadline-${order.id}`}>
                              {formatDate(order.orderDeadline)}
                            </TableCell>
                            <TableCell data-testid={`text-shipment-date-${order.id}`}>
                              {formatDate(order.shipmentDate)}
                            </TableCell>
                            <TableCell data-testid={`text-shipment-type-${order.id}`}>
                              {getShipmentTypeLabel(order.shipmentType)}
                            </TableCell>
                            <TableCell data-testid={`badge-payment-status-${order.id}`}>
                              <Badge variant={getPaymentStatusVariant(order.paymentStatus) as any}>
                                {getPaymentStatusLabel(order.paymentStatus)}
                              </Badge>
                            </TableCell>
                            <TableCell data-testid={`text-payment-type-${order.id}`}>
                              {getPaymentTypeLabel(order.paymentType)}
                            </TableCell>
                            <TableCell data-testid={`text-discount-${order.id}`}>
                              {order.discount}%
                            </TableCell>
                            <TableCell data-testid={`text-referrer-${order.id}`}>
                              <Badge variant="outline">{getReferrerLabel(order.referrer)}</Badge>
                            </TableCell>
                            <TableCell data-testid={`text-bill-number-${order.id}`}>
                              {order.billNumber}
                            </TableCell>
                            <TableCell className="text-right font-medium" data-testid={`text-total-${order.id}`}>
                              ${parseFloat(String(order.totalAmount)).toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center justify-end gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEditOrder(order)}
                                  data-testid={`button-edit-order-${order.id}`}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDeleteOrder(order.id)}
                                  data-testid={`button-delete-order-${order.id}`}
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                          {isExpanded && (
                            <TableRow key={`${order.id}-details`} data-testid={`row-order-details-${order.id}`}>
                              <TableCell colSpan={13} className="bg-muted/30 p-0">
                                <div className="p-4">
                                  <h4 className="font-semibold mb-3">Order Products</h4>
                                  {order.lineItems.length > 0 ? (
                                    <div className="border rounded-md bg-background">
                                      <Table>
                                        <TableHeader>
                                          <TableRow>
                                            <TableHead>Product</TableHead>
                                            <TableHead className="text-right">Quantity</TableHead>
                                            <TableHead className="text-right">Unit Price</TableHead>
                                            <TableHead className="text-right">Line Total</TableHead>
                                          </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                          {order.lineItems.map((item) => (
                                            <TableRow key={item.id} data-testid={`row-line-item-${item.id}`}>
                                              <TableCell className="font-medium" data-testid={`text-product-name-${item.id}`}>
                                                {item.recipeName}
                                              </TableCell>
                                              <TableCell className="text-right" data-testid={`text-quantity-${item.id}`}>
                                                {item.quantity}
                                              </TableCell>
                                              <TableCell className="text-right" data-testid={`text-unit-price-${item.id}`}>
                                                ${parseFloat(String(item.unitPrice)).toFixed(2)}
                                              </TableCell>
                                              <TableCell className="text-right font-medium" data-testid={`text-line-total-${item.id}`}>
                                                ${parseFloat(String(item.lineTotal)).toFixed(2)}
                                              </TableCell>
                                            </TableRow>
                                          ))}
                                        </TableBody>
                                      </Table>
                                    </div>
                                  ) : (
                                    <p className="text-muted-foreground text-sm">No products in this order.</p>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </Fragment>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {customer && (
        <OrderFormDialog
          open={isOrderFormOpen}
          onOpenChange={(open) => {
            setIsOrderFormOpen(open);
            if (!open) setEditingOrder(null);
          }}
          initialData={editingOrder || undefined}
          customerId={customer.id}
          customerReferrer={customer.referrer}
          recipes={mockRecipes}
          onSubmit={editingOrder ? handleUpdateOrder : handleAddOrder}
        />
      )}
    </div>
  );
}
