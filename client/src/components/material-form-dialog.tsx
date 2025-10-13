import { useState } from "react";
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

interface MaterialFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: {
    id: string;
    name: string;
    type: string;
    color: string;
    quantity: number;
    unit: string;
  };
  onSubmit: (data: {
    name: string;
    type: string;
    color: string;
    quantity: number;
    unit: string;
  }) => void;
}

export function MaterialFormDialog({
  open,
  onOpenChange,
  initialData,
  onSubmit,
}: MaterialFormDialogProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [type, setType] = useState(initialData?.type || "");
  const [color, setColor] = useState(initialData?.color || "");
  const [quantity, setQuantity] = useState(initialData?.quantity.toString() || "");
  const [unit, setUnit] = useState(initialData?.unit || "yards");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      type,
      color,
      quantity: parseFloat(quantity),
      unit,
    });
    setName("");
    setType("");
    setColor("");
    setQuantity("");
    setUnit("yards");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" data-testid="dialog-material-form">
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
                <Input
                  id="type"
                  placeholder="e.g., Fabric"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  required
                  data-testid="input-material-type"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  placeholder="e.g., Navy Blue"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  required
                  data-testid="input-material-color"
                />
              </div>
            </div>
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
                <Label htmlFor="unit">Unit</Label>
                <Input
                  id="unit"
                  placeholder="e.g., yards"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  required
                  data-testid="input-material-unit"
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
