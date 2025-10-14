import { useState, Fragment } from "react";
import { useRoute, useLocation } from "wouter";
import { ArrowLeft, Plus, Pencil, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import type { Customer, Order, OrderLine } from "@shared/schema";
import { useSettings } from "@/contexts/settings-context";
import { OrderFormDialog } from "@/components/order-form-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

// Extended Order type with line items
type OrderWithLineItems = Order & {
  lineItems: OrderLine[];
};

export default function CustomerDetailPage() {
  const [, params] = useRoute("/customers/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { referrers, currencySymbol } = useSettings();
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<OrderWithLineItems | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const customerId = params?.id;

  const { data: customer, isLoading: isLoadingCustomer } = useQuery<Customer>({
    queryKey: ["/api/customers", customerId],
    enabled: !!customerId,
  });

  const { data: customerOrders = [], isLoading: isLoadingOrders } = useQuery<OrderWithLineItems[]>({
    queryKey: ["/api/orders/customer", customerId],
    enabled: !!customerId,
  });

  const addOrderMutation = useMutation({
    mutationFn: (data: { order: Omit<Order, "id" | "createdAt" | "updatedAt">; lineItems: Omit<OrderLine, "id" | "orderId" | "createdAt">[] }) =>
      apiRequest("POST", "/api/orders", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders/customer", customerId] });
      toast({ title: "Order added successfully" });
      setIsOrderFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error adding order", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { order: Partial<Order>; lineItems: Omit<OrderLine, "id" | "orderId" | "createdAt">[] | null } }) =>
      apiRequest("PATCH", `/api/orders/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders/customer", customerId] });
      toast({ title: "Order updated successfully" });
      setEditingOrder(null);
      setIsOrderFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error updating order", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const deleteOrderMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/orders/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders/customer", customerId] });
      toast({ title: "Order deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error deleting order", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const handleAddOrder = (data: any) => {
    addOrderMutation.mutate(data);
  };

  const handleUpdateOrder = (data: any) => {
    if (editingOrder) {
      updateOrderMutation.mutate({ id: editingOrder.id, data });
    }
  };

  const handleDeleteOrder = (id: string) => {
    if (confirm("Are you sure you want to delete this order?")) {
      deleteOrderMutation.mutate(id);
    }
  };

  const handleEditOrder = (order: OrderWithLineItems) => {
    setEditingOrder(order);
    setIsOrderFormOpen(true);
  };

  if (isLoadingCustomer || isLoadingOrders) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="text-center py-12 text-muted-foreground">
          Loading customer details...
        </div>
      </div>
    );
  }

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

  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString();
  };

  const parseDecimal = (value: string | number | null | undefined): number => {
    if (value === null || value === undefined) return 0;
    if (typeof value === 'number') return value;
    return parseFloat(value) || 0;
  };

  return (
    <>
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => setLocation("/customers")}
            className="mb-4"
            data-testid="button-back-to-customers"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Customers
          </Button>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Customer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">Name</h3>
                  <p className="text-base" data-testid="text-customer-name">{customer.name}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">Email</h3>
                  <p className="text-base" data-testid="text-customer-email">{customer.email}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">Phone</h3>
                  <p className="text-base" data-testid="text-customer-phone">{customer.phoneNumber}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">Location</h3>
                  <p className="text-base" data-testid="text-customer-location">
                    {customer.city}, {customer.county}, {customer.country}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">Postal Address</h3>
                  <p className="text-base" data-testid="text-customer-address">{customer.postalAddress}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">Referral Source</h3>
                  <p className="text-base capitalize" data-testid="text-customer-referrer">{customer.referrer}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle>Order History</CardTitle>
            <Button onClick={() => { setEditingOrder(null); setIsOrderFormOpen(true); }} data-testid="button-add-order">
              <Plus className="h-4 w-4 mr-2" />
              New Order
            </Button>
          </CardHeader>
          <CardContent>
            {customerOrders.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No orders found for this customer
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]"></TableHead>
                    <TableHead>Order #</TableHead>
                    <TableHead>Order Date</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Shipment Date</TableHead>
                    <TableHead>Shipment Type</TableHead>
                    <TableHead>Payment Status</TableHead>
                    <TableHead>Payment Type</TableHead>
                    <TableHead>Discount (%)</TableHead>
                    <TableHead>Bill #</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerOrders.map((order) => (
                    <Fragment key={order.id}>
                      <TableRow data-testid={`row-order-${order.id}`}>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
                            data-testid={`button-expand-order-${order.id}`}
                          >
                            {expandedOrderId === order.id ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </Button>
                        </TableCell>
                        <TableCell className="font-medium" data-testid={`text-order-number-${order.id}`}>{order.orderNumber}</TableCell>
                        <TableCell data-testid={`text-order-date-${order.id}`}>{formatDate(order.orderDate)}</TableCell>
                        <TableCell data-testid={`text-order-deadline-${order.id}`}>{formatDate(order.orderDeadline)}</TableCell>
                        <TableCell data-testid={`text-order-shipment-date-${order.id}`}>{order.shipmentDate ? formatDate(order.shipmentDate) : "—"}</TableCell>
                        <TableCell data-testid={`text-order-shipment-type-${order.id}`}>{getShipmentTypeLabel(order.shipmentType)}</TableCell>
                        <TableCell>
                          <Badge variant={getPaymentStatusVariant(order.paymentStatus)} data-testid={`badge-payment-status-${order.id}`}>
                            {getPaymentStatusLabel(order.paymentStatus)}
                          </Badge>
                        </TableCell>
                        <TableCell data-testid={`text-payment-type-${order.id}`}>{getPaymentTypeLabel(order.paymentType)}</TableCell>
                        <TableCell data-testid={`text-discount-${order.id}`}>{parseDecimal(order.discount).toFixed(2)}%</TableCell>
                        <TableCell data-testid={`text-bill-number-${order.id}`}>{order.billNumber}</TableCell>
                        <TableCell className="text-right font-medium" data-testid={`text-total-${order.id}`}>
                          {currencySymbol}{parseDecimal(order.totalAmount).toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditOrder(order)}
                              data-testid={`button-edit-order-${order.id}`}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteOrder(order.id)}
                              data-testid={`button-delete-order-${order.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      {expandedOrderId === order.id && order.lineItems && (
                        <TableRow>
                          <TableCell colSpan={12} className="bg-muted/50">
                            <div className="p-4">
                              <h4 className="font-semibold mb-3">Order Items</h4>
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Recipe</TableHead>
                                    <TableHead className="text-right">Quantity</TableHead>
                                    <TableHead className="text-right">Unit Price</TableHead>
                                    <TableHead className="text-right">Line Total</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {order.lineItems.map((item, index) => (
                                    <TableRow key={item.id || index}>
                                      <TableCell data-testid={`text-line-recipe-${index}`}>{item.recipeName}</TableCell>
                                      <TableCell className="text-right" data-testid={`text-line-quantity-${index}`}>{item.quantity}</TableCell>
                                      <TableCell className="text-right" data-testid={`text-line-unit-price-${index}`}>
                                        {currencySymbol}{parseDecimal(item.unitPrice).toFixed(2)}
                                      </TableCell>
                                      <TableCell className="text-right font-medium" data-testid={`text-line-total-${index}`}>
                                        {currencySymbol}{parseDecimal(item.lineTotal).toFixed(2)}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </Fragment>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <OrderFormDialog
        open={isOrderFormOpen}
        onOpenChange={(open) => {
          setIsOrderFormOpen(open);
          if (!open) setEditingOrder(null);
        }}
        onSubmit={editingOrder ? handleUpdateOrder : handleAddOrder}
        customerId={customerId!}
        initialData={editingOrder || undefined}
      />
    </>
  );
}
