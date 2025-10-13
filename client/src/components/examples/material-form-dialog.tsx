import { useState } from "react";
import { MaterialFormDialog } from "../material-form-dialog";
import { Button } from "@/components/ui/button";

export default function MaterialFormDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Material Form</Button>
      <MaterialFormDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => {
          console.log("Material submitted:", data);
          setOpen(false);
        }}
      />
    </div>
  );
}
