import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Edit, Check, ChevronsUpDown, Upload, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface RecipeMaterial {
  materialName: string;
  quantity: number;
  unitOfMeasure: string;
}

interface InventoryMaterial {
  id: string;
  name: string;
  type: string;
  unitOfMeasure: string;
  length?: number;
  width?: number;
  quantity: number;
  unitPrice: number;
}

interface RecipeFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  materialsInventory: InventoryMaterial[];
  initialData?: {
    id: string;
    name: string;
    description: string;
    instructions: string;
    materials: RecipeMaterial[];
    imageUrl?: string;
  };
  onSubmit: (data: {
    name: string;
    description: string;
    instructions: string;
    materials: RecipeMaterial[];
    imageUrl?: string;
  }) => void;
}

export function RecipeFormDialog({
  open,
  onOpenChange,
  materialsInventory,
  initialData,
  onSubmit,
}: RecipeFormDialogProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [instructions, setInstructions] = useState(initialData?.instructions || "");
  const [materials, setMaterials] = useState<RecipeMaterial[]>(initialData?.materials || []);
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || "");
  
  // Material form state
  const [showMaterialForm, setShowMaterialForm] = useState(false);
  const [editingMaterialIndex, setEditingMaterialIndex] = useState<number | null>(null);
  const [materialName, setMaterialName] = useState("");
  const [materialQuantity, setMaterialQuantity] = useState("");
  const [materialUnit, setMaterialUnit] = useState("meter");
  const [materialComboOpen, setMaterialComboOpen] = useState(false);

  // Update form when initialData changes (for editing)
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDescription(initialData.description);
      setInstructions(initialData.instructions);
      setMaterials(initialData.materials);
      setImageUrl(initialData.imageUrl || "");
    } else {
      setName("");
      setDescription("");
      setInstructions("");
      setMaterials([]);
      setImageUrl("");
    }
  }, [initialData]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, description, instructions, materials, imageUrl: imageUrl || undefined });
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setInstructions("");
    setMaterials([]);
    setImageUrl("");
    resetMaterialForm();
  };

  const resetMaterialForm = () => {
    setMaterialName("");
    setMaterialQuantity("");
    setMaterialUnit("meter");
    setShowMaterialForm(false);
    setEditingMaterialIndex(null);
    setMaterialComboOpen(false);
  };

  const handleMaterialSelect = (materialId: string) => {
    const selectedMaterial = materialsInventory.find(m => m.id === materialId);
    if (selectedMaterial) {
      setMaterialName(selectedMaterial.name);
      setMaterialUnit(selectedMaterial.unitOfMeasure);
    }
    setMaterialComboOpen(false);
  };

  const handleAddMaterial = () => {
    if (materialName && materialQuantity) {
      const newMaterial: RecipeMaterial = {
        materialName,
        quantity: parseFloat(materialQuantity),
        unitOfMeasure: materialUnit,
      };
      
      if (editingMaterialIndex !== null) {
        const updatedMaterials = [...materials];
        updatedMaterials[editingMaterialIndex] = newMaterial;
        setMaterials(updatedMaterials);
      } else {
        setMaterials([...materials, newMaterial]);
      }
      
      resetMaterialForm();
    }
  };

  const handleEditMaterial = (index: number) => {
    const material = materials[index];
    setMaterialName(material.materialName);
    setMaterialQuantity(material.quantity.toString());
    setMaterialUnit(material.unitOfMeasure);
    setEditingMaterialIndex(index);
    setShowMaterialForm(true);
  };

  const handleDeleteMaterial = (index: number) => {
    setMaterials(materials.filter((_, i) => i !== index));
  };

  const getUnitLabel = (unit: string) => {
    switch (unit) {
      case "meter":
        return "m";
      case "square_meter":
        return "m²";
      case "piece":
        return "pcs";
      case "yard":
        return "yd";
      case "inch":
        return "in";
      default:
        return unit;
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) resetForm();
    }}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="dialog-recipe-form">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Recipe" : "Add New Recipe"}</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update your sewing recipe details below."
              : "Create a new sewing recipe by filling out the details below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Recipe Name</Label>
              <Input
                id="name"
                placeholder="e.g., Summer Dress"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-testid="input-recipe-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the project..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                required
                data-testid="input-recipe-description"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                placeholder="Step-by-step instructions..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={6}
                required
                data-testid="input-recipe-instructions"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="recipeImage">Recipe Image (Optional)</Label>
              {imageUrl ? (
                <div className="space-y-2">
                  <div className="relative w-full h-48 border rounded-md overflow-hidden">
                    <img
                      src={imageUrl}
                      alt="Recipe preview"
                      className="w-full h-full object-cover"
                      data-testid="img-recipe-preview"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => document.getElementById('recipeImage')?.click()}
                      data-testid="button-change-recipe-image"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Change Image
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleRemoveImage}
                      data-testid="button-remove-recipe-image"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed rounded-md p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Click to upload a recipe image
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => document.getElementById('recipeImage')?.click()}
                    data-testid="button-upload-recipe-image"
                  >
                    Choose File
                  </Button>
                </div>
              )}
              <Input
                id="recipeImage"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                data-testid="input-recipe-image"
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Required Materials</h3>
                  <p className="text-sm text-muted-foreground">
                    Add materials needed for this recipe
                  </p>
                </div>
                {!showMaterialForm && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowMaterialForm(true)}
                    data-testid="button-add-material-to-recipe"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Material
                  </Button>
                )}
              </div>

              {showMaterialForm && (
                <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
                  <div className="space-y-2">
                    <Label htmlFor="materialName">Select Material from Inventory</Label>
                    <Popover open={materialComboOpen} onOpenChange={setMaterialComboOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={materialComboOpen}
                          className="w-full justify-between"
                          type="button"
                          data-testid="button-select-material"
                        >
                          {materialName || "Select material..."}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search materials..." />
                          <CommandList>
                            <CommandEmpty>No material found.</CommandEmpty>
                            <CommandGroup>
                              {materialsInventory.map((material) => (
                                <CommandItem
                                  key={material.id}
                                  value={material.name}
                                  onSelect={() => handleMaterialSelect(material.id)}
                                  data-testid={`option-material-${material.id}`}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      materialName === material.name ? "opacity-100" : "opacity-0"
                                    )}
                                  />
                                  <div className="flex-1">
                                    <div className="font-medium">{material.name}</div>
                                    <div className="text-sm text-muted-foreground">
                                      {material.type} • {material.quantity} {getUnitLabel(material.unitOfMeasure)}
                                    </div>
                                  </div>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="materialQuantity">Quantity Needed</Label>
                      <Input
                        id="materialQuantity"
                        type="number"
                        step="0.1"
                        placeholder="e.g., 2.5"
                        value={materialQuantity}
                        onChange={(e) => setMaterialQuantity(e.target.value)}
                        data-testid="input-material-quantity-recipe"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="materialUnit">Unit of Measure</Label>
                      <Select value={materialUnit} onValueChange={setMaterialUnit}>
                        <SelectTrigger id="materialUnit" data-testid="select-material-unit-recipe">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="meter">Meter</SelectItem>
                          <SelectItem value="square_meter">Square Meter</SelectItem>
                          <SelectItem value="yard">Yard</SelectItem>
                          <SelectItem value="inch">Inch</SelectItem>
                          <SelectItem value="piece">Piece</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAddMaterial}
                      disabled={!materialName || !materialQuantity}
                      data-testid="button-save-material-recipe"
                    >
                      {editingMaterialIndex !== null ? "Update" : "Add"} Material
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={resetMaterialForm}
                      data-testid="button-cancel-material-recipe"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {materials.length > 0 && (
                <div className="space-y-2">
                  {materials.map((material, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                      data-testid={`material-item-recipe-${index}`}
                    >
                      <div className="flex-1">
                        <p className="font-medium">{material.materialName}</p>
                        <Badge variant="secondary" className="mt-1">
                          {material.quantity} {getUnitLabel(material.unitOfMeasure)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditMaterial(index)}
                          data-testid={`button-edit-material-recipe-${index}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteMaterial(index)}
                          data-testid={`button-delete-material-recipe-${index}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {materials.length === 0 && !showMaterialForm && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No materials added yet. Click "Add Material" to get started.
                </p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-recipe">
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save-recipe">
              {initialData ? "Update Recipe" : "Create Recipe"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
