import { useState } from "react";
import { Plus, Users } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { CustomerTable } from "@/components/customer-table";
import { CustomerFormDialog } from "@/components/customer-form-dialog";
import { SearchBar } from "@/components/search-bar";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Customer } from "@shared/schema";

export default function CustomersPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const { data: customers = [], isLoading } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const addMutation = useMutation({
    mutationFn: (data: Omit<Customer, "id" | "createdAt" | "updatedAt">) =>
      apiRequest("POST", "/api/customers", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({ title: "Customer added successfully" });
      setIsFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error adding customer", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Customer> }) =>
      apiRequest("PATCH", `/api/customers/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({ title: "Customer updated successfully" });
      setEditingCustomer(null);
      setIsFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error updating customer", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/customers/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({ title: "Customer deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error deleting customer", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phoneNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCustomer = (data: {
    name: string;
    country: string;
    county: string;
    city: string;
    postalAddress: string;
    phoneNumber: string;
    email: string;
    referrer: string;
  }) => {
    addMutation.mutate(data);
  };

  const handleEditCustomer = (id: string) => {
    const customer = customers.find((c) => c.id === id);
    if (customer) {
      setEditingCustomer(customer);
      setIsFormOpen(true);
    }
  };

  const handleUpdateCustomer = (data: {
    name: string;
    country: string;
    county: string;
    city: string;
    postalAddress: string;
    phoneNumber: string;
    email: string;
    referrer: string;
  }) => {
    if (editingCustomer) {
      updateMutation.mutate({ id: editingCustomer.id, data });
    }
  };

  const handleDeleteCustomer = (id: string) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleViewCustomer = (id: string) => {
    setLocation(`/customers/${id}`);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="text-center py-12 text-muted-foreground">
          Loading customers...
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8 max-w-7xl">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2">Customer Management</h1>
            <p className="text-muted-foreground">
              Manage your client database and contact information
            </p>
          </div>
          <Button onClick={() => { setEditingCustomer(null); setIsFormOpen(true); }} data-testid="button-add-customer">
            <Plus className="h-4 w-4 mr-2" />
            Add Customer
          </Button>
        </div>

        {customers.length > 0 && (
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search customers..."
          />
        )}

        {filteredCustomers.length === 0 && searchQuery ? (
          <div className="text-center py-12 text-muted-foreground">
            No customers found matching "{searchQuery}"
          </div>
        ) : filteredCustomers.length === 0 ? (
          <EmptyState
            icon={<Users className="h-8 w-8" />}
            title="No customers yet"
            description="Start building your customer database. Add client contact information and track referral sources."
            actionLabel="Add Customer"
            onAction={() => setIsFormOpen(true)}
          />
        ) : (
          <CustomerTable
            customers={filteredCustomers}
            onEdit={handleEditCustomer}
            onDelete={handleDeleteCustomer}
            onView={handleViewCustomer}
          />
        )}
      </div>

      <CustomerFormDialog
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) setEditingCustomer(null);
        }}
        onSubmit={editingCustomer ? handleUpdateCustomer : handleAddCustomer}
        initialData={editingCustomer ? {
          id: editingCustomer.id,
          name: editingCustomer.name,
          country: editingCustomer.country,
          county: editingCustomer.county,
          city: editingCustomer.city,
          postalAddress: editingCustomer.postalAddress,
          phoneNumber: editingCustomer.phoneNumber,
          email: editingCustomer.email,
          referrer: editingCustomer.referrer,
        } : undefined}
      />
    </div>
  );
}
