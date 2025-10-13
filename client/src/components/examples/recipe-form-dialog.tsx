import { useState } from "react";
import { RecipeFormDialog } from "../recipe-form-dialog";
import { Button } from "@/components/ui/button";

const mockMaterials = [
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
];

export default function RecipeFormDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Recipe Form</Button>
      <RecipeFormDialog
        open={open}
        onOpenChange={setOpen}
        materialsInventory={mockMaterials}
        onSubmit={(data) => {
          console.log("Recipe submitted:", data);
          setOpen(false);
        }}
      />
    </div>
  );
}
