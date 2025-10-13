import { useState } from "react";
import { Plus, Users } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CustomerTable } from "@/components/customer-table";
import { CustomerFormDialog } from "@/components/customer-form-dialog";
import { SearchBar } from "@/components/search-bar";
import { EmptyState } from "@/components/empty-state";
import { useCustomers } from "@/contexts/customer-context";

export default function CustomersPage() {
  const [, setLocation] = useLocation();
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCustomers();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<typeof customers[0] | null>(null);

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
    addCustomer(data);
    setIsFormOpen(false);
    console.log("Customer added:", data);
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
      updateCustomer(editingCustomer.id, data);
      setEditingCustomer(null);
      setIsFormOpen(false);
      console.log("Customer updated:", data);
    }
  };

  const handleDeleteCustomer = (id: string) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      deleteCustomer(id);
      console.log("Customer deleted:", id);
    }
  };

  const handleViewCustomer = (id: string) => {
    setLocation(`/customers/${id}`);
  };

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
        initialData={editingCustomer || undefined}
        onSubmit={editingCustomer ? handleUpdateCustomer : handleAddCustomer}
      />
    </div>
  );
}
