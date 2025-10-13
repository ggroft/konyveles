import { createContext, useContext, useState, ReactNode } from "react";
import { mockCustomers, mockOrders } from "@/lib/mock-data";
import type { Order } from "@shared/schema";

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

interface CustomerContextType {
  customers: Customer[];
  orders: Order[];
  addCustomer: (customer: Omit<Customer, "id">) => void;
  updateCustomer: (id: string, customer: Omit<Customer, "id">) => void;
  deleteCustomer: (id: string) => void;
  getCustomerById: (id: string) => Customer | undefined;
  getOrdersByCustomerId: (customerId: string) => Order[];
  addOrder: (order: Omit<Order, "id">) => void;
  updateOrder: (id: string, order: Omit<Order, "id">) => void;
  deleteOrder: (id: string) => void;
  getOrderById: (id: string) => Order | undefined;
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const addCustomer = (customerData: Omit<Customer, "id">) => {
    const newCustomer = {
      id: Date.now().toString(),
      ...customerData,
    };
    setCustomers([...customers, newCustomer]);
  };

  const updateCustomer = (id: string, customerData: Omit<Customer, "id">) => {
    setCustomers(customers.map((c) => (c.id === id ? { ...c, ...customerData } : c)));
  };

  const deleteCustomer = (id: string) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  const getCustomerById = (id: string) => {
    return customers.find((c) => c.id === id);
  };

  const getOrdersByCustomerId = (customerId: string) => {
    return orders.filter((o) => o.customerId === customerId);
  };

  const addOrder = (orderData: Omit<Order, "id">) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      ...orderData,
    };
    setOrders((prev) => [...prev, newOrder]);
  };

  const updateOrder = (id: string, orderData: Omit<Order, "id">) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...orderData } : o)));
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const getOrderById = (id: string) => {
    return orders.find((o) => o.id === id);
  };

  return (
    <CustomerContext.Provider
      value={{
        customers,
        orders,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        getCustomerById,
        getOrdersByCustomerId,
        addOrder,
        updateOrder,
        deleteOrder,
        getOrderById,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomers() {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error("useCustomers must be used within a CustomerProvider");
  }
  return context;
}
