import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2 } from "lucide-react";

interface Customer {
  id: string;
  name: string;
  country: string;
  county: string;
  city: string;
  postalAddress: string;
  phoneNumber: string;
  email: string;
  referrer: string;
}

interface CustomerTableProps {
  customers: Customer[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export function CustomerTable({ customers, onEdit, onDelete, onView }: CustomerTableProps) {
  if (customers.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground" data-testid="text-no-customers">
        No customers found. Add your first customer to get started.
      </div>
    );
  }

  const getReferrerBadgeVariant = (referrer: string) => {
    switch (referrer) {
      case "facebook":
      case "instagram":
      case "messenger":
        return "default";
      case "site":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getReferrerLabel = (referrer: string) => {
    switch (referrer) {
      case "site":
        return "Website";
      case "messenger":
        return "Messenger";
      case "facebook":
        return "Facebook";
      case "instagram":
        return "Instagram";
      case "referral":
        return "Referral";
      default:
        return "Other";
    }
  };

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Referrer</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="hover-elevate cursor-pointer" data-testid={`row-customer-${customer.id}`}>
              <TableCell className="font-medium" onClick={() => onView(customer.id)} data-testid={`text-customer-name-${customer.id}`}>
                {customer.name}
              </TableCell>
              <TableCell onClick={() => onView(customer.id)} data-testid={`text-customer-email-${customer.id}`}>
                {customer.email}
              </TableCell>
              <TableCell onClick={() => onView(customer.id)} data-testid={`text-customer-phone-${customer.id}`}>
                {customer.phoneNumber}
              </TableCell>
              <TableCell onClick={() => onView(customer.id)} data-testid={`text-customer-location-${customer.id}`}>
                <div className="text-sm">
                  <div>{customer.city}, {customer.county}</div>
                  <div className="text-muted-foreground">{customer.country}</div>
                </div>
              </TableCell>
              <TableCell onClick={() => onView(customer.id)} data-testid={`badge-customer-referrer-${customer.id}`}>
                <Badge variant={getReferrerBadgeVariant(customer.referrer) as any}>
                  {getReferrerLabel(customer.referrer)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(customer.id)}
                    data-testid={`button-edit-customer-${customer.id}`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(customer.id)}
                    data-testid={`button-delete-customer-${customer.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
