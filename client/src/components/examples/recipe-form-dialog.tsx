import { useState } from "react";
import { RecipeFormDialog } from "../recipe-form-dialog";
import { Button } from "@/components/ui/button";

export default function RecipeFormDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Recipe Form</Button>
      <RecipeFormDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => {
          console.log("Recipe submitted:", data);
          setOpen(false);
        }}
      />
    </div>
  );
}
