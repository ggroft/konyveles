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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSettings } from "@/contexts/settings-context";

interface MaterialFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: {
    id: string;
    name: string;
    type: string;
    unitOfMeasure: string;
    length?: number;
    width?: number;
    quantity: number;
    unitPrice: number;
  };
  onSubmit: (data: {
    name: string;
    type: string;
    unitOfMeasure: string;
    length?: number;
    width?: number;
    quantity: number;
    unitPrice: number;
  }) => void;
}

export function MaterialFormDialog({
  open,
  onOpenChange,
  initialData,
  onSubmit,
}: MaterialFormDialogProps) {
  const { materialTypes, currencySymbol } = useSettings();
  
  const [name, setName] = useState(initialData?.name || "");
  const [type, setType] = useState(initialData?.type || "");
  const [unitOfMeasure, setUnitOfMeasure] = useState(initialData?.unitOfMeasure || "meter");
  const [length, setLength] = useState(initialData?.length?.toString() || "");
  const [width, setWidth] = useState(initialData?.width?.toString() || "");
  const [quantity, setQuantity] = useState(initialData?.quantity.toString() || "");
  const [unitPrice, setUnitPrice] = useState(initialData?.unitPrice.toString() || "");

  // Update form when initialData changes (for editing)
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setType(initialData.type);
      setUnitOfMeasure(initialData.unitOfMeasure);
      setLength(initialData.length?.toString() || "");
      setWidth(initialData.width?.toString() || "");
      setQuantity(initialData.quantity.toString());
      setUnitPrice(initialData.unitPrice.toString());
    } else {
      setName("");
      setType("");
      setUnitOfMeasure("meter");
      setLength("");
      setWidth("");
      setQuantity("");
      setUnitPrice("");
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      type,
      unitOfMeasure,
      length: length ? parseFloat(length) : undefined,
      width: width ? parseFloat(width) : undefined,
      quantity: parseFloat(quantity),
      unitPrice: parseFloat(unitPrice),
    });
    setName("");
    setType("");
    setUnitOfMeasure("meter");
    setLength("");
    setWidth("");
    setQuantity("");
    setUnitPrice("");
  };

  const showDimensions = unitOfMeasure === "meter" || unitOfMeasure === "square_meter";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-material-form">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Material" : "Add New Material"}</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update material details below."
              : "Add a new material to your inventory."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Material Name</Label>
              <Input
                id="name"
                placeholder="e.g., Cotton Fabric"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-testid="input-material-name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select value={type} onValueChange={setType} required>
                  <SelectTrigger id="type" data-testid="select-material-type">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent>
                    {materialTypes.map((materialType) => (
                      <SelectItem key={materialType.id} value={materialType.name}>
                        {materialType.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="unitOfMeasure">Unit of Measure</Label>
                <Select value={unitOfMeasure} onValueChange={setUnitOfMeasure}>
                  <SelectTrigger id="unitOfMeasure" data-testid="select-unit-of-measure">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="meter">Meter</SelectItem>
                    <SelectItem value="square_meter">Square Meter</SelectItem>
                    <SelectItem value="piece">Piece</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {showDimensions && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="length">Length (m) {unitOfMeasure === "square_meter" && "*"}</Label>
                  <Input
                    id="length"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 5.5"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    required={unitOfMeasure === "square_meter"}
                    data-testid="input-material-length"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="width">Width (m) {unitOfMeasure === "square_meter" && "*"}</Label>
                  <Input
                    id="width"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 1.5"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    required={unitOfMeasure === "square_meter"}
                    data-testid="input-material-width"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 5"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                  data-testid="input-material-quantity"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unitPrice">Unit Price ({currencySymbol})</Label>
                <Input
                  id="unitPrice"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 12.50"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                  required
                  data-testid="input-material-unit-price"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-material">
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save-material">
              {initialData ? "Update Material" : "Add Material"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
