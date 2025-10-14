import { useState } from "react";
import { Plus, Package } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { MaterialTable } from "@/components/material-table";
import { MaterialFormDialog } from "@/components/material-form-dialog";
import { SearchBar } from "@/components/search-bar";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface Material {
  id: string;
  name: string;
  type: string;
  unitOfMeasure: string;
  length?: number;
  width?: number;
  quantity: number;
  unitPrice: number;
}

export default function MaterialsPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);

  const { data: materials = [], isLoading } = useQuery<Material[]>({
    queryKey: ["/api/materials"],
  });

  const addMutation = useMutation({
    mutationFn: (data: Omit<Material, "id">) =>
      apiRequest("POST", "/api/materials", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/materials"] });
      toast({ title: "Material added successfully" });
      setIsFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error adding material", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Material> }) =>
      apiRequest("PATCH", `/api/materials/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/materials"] });
      toast({ title: "Material updated successfully" });
      setEditingMaterial(null);
      setIsFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error updating material", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/materials/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/materials"] });
      toast({ title: "Material deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error deleting material", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const filteredMaterials = materials.filter(
    (material) =>
      material.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      material.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddMaterial = (data: {
    name: string;
    type: string;
    unitOfMeasure: string;
    length?: number;
    width?: number;
    quantity: number;
    unitPrice: number;
  }) => {
    addMutation.mutate(data);
  };

  const handleEditMaterial = (id: string) => {
    const material = materials.find((m) => m.id === id);
    if (material) {
      setEditingMaterial(material);
      setIsFormOpen(true);
    }
  };

  const handleUpdateMaterial = (data: {
    name: string;
    type: string;
    unitOfMeasure: string;
    length?: number;
    width?: number;
    quantity: number;
    unitPrice: number;
  }) => {
    if (editingMaterial) {
      updateMutation.mutate({ id: editingMaterial.id, data });
    }
  };

  const handleDeleteMaterial = (id: string) => {
    if (confirm("Are you sure you want to delete this material?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="text-center py-12 text-muted-foreground">
          Loading materials...
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8 max-w-7xl">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2">Materials Inventory</h1>
            <p className="text-muted-foreground">
              Track your fabrics, threads, and notions
            </p>
          </div>
          <Button onClick={() => { setEditingMaterial(null); setIsFormOpen(true); }} data-testid="button-add-material">
            <Plus className="h-4 w-4 mr-2" />
            Add Material
          </Button>
        </div>

        {materials.length > 0 && (
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search materials..."
          />
        )}

        {filteredMaterials.length === 0 && searchQuery ? (
          <div className="text-center py-12 text-muted-foreground">
            No materials found matching "{searchQuery}"
          </div>
        ) : filteredMaterials.length === 0 ? (
          <EmptyState
            icon={<Package className="h-12 w-12" />}
            title="No materials yet"
            description="Start building your materials inventory. Add fabrics, threads, and notions to track your supplies."
            actionLabel="Add Material"
            onAction={() => setIsFormOpen(true)}
          />
        ) : (
          <MaterialTable
            materials={filteredMaterials}
            onEdit={handleEditMaterial}
            onDelete={handleDeleteMaterial}
          />
        )}

        <MaterialFormDialog
          open={isFormOpen}
          onOpenChange={(open) => {
            setIsFormOpen(open);
            if (!open) setEditingMaterial(null);
          }}
          onSubmit={editingMaterial ? handleUpdateMaterial : handleAddMaterial}
          initialData={editingMaterial || undefined}
        />
      </div>
    </div>
  );
}
