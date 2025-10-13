import { useRoute, useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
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
import type { Order } from "@shared/schema";

//todo: remove mock functionality
const mockCustomers = [
  {
    id: "1",
    name: "Sarah Johnson",
    country: "USA",
    county: "California",
    city: "San Francisco",
    postalAddress: "123 Market Street, Apt 4B",
    phoneNumber: "+1 415 555 0123",
    email: "sarah.j@email.com",
    referrer: "facebook",
  },
  {
    id: "2",
    name: "Emily Chen",
    country: "Canada",
    county: "Ontario",
    city: "Toronto",
    postalAddress: "456 Queen Street West",
    phoneNumber: "+1 416 555 0456",
    email: "emily.chen@email.com",
    referrer: "site",
  },
  {
    id: "3",
    name: "Maria Garcia",
    country: "USA",
    county: "Texas",
    city: "Austin",
    postalAddress: "789 Congress Avenue, Suite 200",
    phoneNumber: "+1 512 555 0789",
    email: "maria.g@email.com",
    referrer: "referral",
  },
];

//todo: remove mock functionality
const mockOrders: Order[] = [
  {
    id: "1",
    customerId: "1",
    orderNumber: "ORD-2024-001",
    orderDate: "2024-01-15",
    orderDeadline: "2024-02-15",
    shipmentDate: "2024-02-10",
    shipmentType: "courier",
    paymentStatus: "paid",
    discount: 10,
    paymentType: "card",
    billNumber: "BILL-001",
    totalAmount: 450,
  },
  {
    id: "2",
    customerId: "1",
    orderNumber: "ORD-2024-015",
    orderDate: "2024-03-10",
    orderDeadline: "2024-04-10",
    shipmentType: "postal",
    paymentStatus: "pending",
    discount: 0,
    paymentType: "bank_transfer",
    billNumber: "BILL-015",
    totalAmount: 320,
  },
  {
    id: "3",
    customerId: "2",
    orderNumber: "ORD-2024-022",
    orderDate: "2024-02-20",
    orderDeadline: "2024-03-20",
    shipmentDate: "2024-03-18",
    shipmentType: "pickup",
    paymentStatus: "paid",
    discount: 15,
    paymentType: "cash",
    billNumber: "BILL-022",
    totalAmount: 580,
  },
];

export default function CustomerDetailPage() {
  const [, params] = useRoute("/customers/:id");
  const [, setLocation] = useLocation();
  const customerId = params?.id;

  const customer = mockCustomers.find((c) => c.id === customerId);
  const customerOrders = mockOrders.filter((o) => o.customerId === customerId);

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

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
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
          <CardHeader>
            <CardTitle>Order History</CardTitle>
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
                      <TableHead>Order Number</TableHead>
                      <TableHead>Order Date</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead>Shipment Date</TableHead>
                      <TableHead>Shipment Type</TableHead>
                      <TableHead>Payment Status</TableHead>
                      <TableHead>Payment Type</TableHead>
                      <TableHead>Discount</TableHead>
                      <TableHead>Bill Number</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customerOrders.map((order) => (
                      <TableRow key={order.id} data-testid={`row-order-${order.id}`}>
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
                        <TableCell data-testid={`text-bill-number-${order.id}`}>
                          {order.billNumber}
                        </TableCell>
                        <TableCell className="text-right font-medium" data-testid={`text-total-${order.id}`}>
                          ${order.totalAmount?.toFixed(2) || "0.00"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
