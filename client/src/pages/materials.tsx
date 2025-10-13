import { useState } from "react";
import { Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MaterialTable } from "@/components/material-table";
import { MaterialFormDialog } from "@/components/material-form-dialog";
import { SearchBar } from "@/components/search-bar";
import { EmptyState } from "@/components/empty-state";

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

//todo: remove mock functionality
const mockMaterials: Material[] = [
  {
    id: "1",
    name: "Cotton Fabric",
    type: "Fabric",
    unitOfMeasure: "meter",
    length: 5.5,
    quantity: 3,
    unitPrice: 12.50,
  },
  {
    id: "2",
    name: "Polyester Thread",
    type: "Thread",
    unitOfMeasure: "piece",
    quantity: 10,
    unitPrice: 3.99,
  },
  {
    id: "3",
    name: "Invisible Zipper",
    type: "Notions",
    unitOfMeasure: "piece",
    quantity: 5,
    unitPrice: 2.50,
  },
  {
    id: "4",
    name: "Silk Lining",
    type: "Fabric",
    unitOfMeasure: "square_meter",
    length: 2.5,
    width: 1.5,
    quantity: 2,
    unitPrice: 25.00,
  },
  {
    id: "5",
    name: "Metal Buttons",
    type: "Notions",
    unitOfMeasure: "piece",
    quantity: 24,
    unitPrice: 0.75,
  },
];

export default function MaterialsPage() {
  const [materials, setMaterials] = useState<Material[]>(mockMaterials);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);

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
    const newMaterial: Material = {
      id: Date.now().toString(),
      ...data,
    };
    setMaterials([...materials, newMaterial]);
    setIsFormOpen(false);
    console.log("Material added:", newMaterial);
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
      const updatedMaterial: Material = {
        ...editingMaterial,
        ...data,
      };
      setMaterials(
        materials.map((m) =>
          m.id === editingMaterial.id ? updatedMaterial : m
        )
      );
      setEditingMaterial(null);
      setIsFormOpen(false);
      console.log("Material updated:", data);
    }
  };

  const handleDeleteMaterial = (id: string) => {
    if (confirm("Are you sure you want to delete this material?")) {
      setMaterials(materials.filter((m) => m.id !== id));
      console.log("Material deleted:", id);
    }
  };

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
            icon={<Package className="h-8 w-8" />}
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
      </div>

      <MaterialFormDialog
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) setEditingMaterial(null);
        }}
        initialData={editingMaterial || undefined}
        onSubmit={editingMaterial ? handleUpdateMaterial : handleAddMaterial}
      />
    </div>
  );
}
