import { Scissors } from "lucide-react";
import { EmptyState } from "../empty-state";

export default function EmptyStateExample() {
  return (
    <div className="p-6 border rounded-md">
      <EmptyState
        icon={<Scissors className="h-8 w-8" />}
        title="No recipes yet"
        description="Get started by creating your first sewing recipe. Add details, instructions, and materials to bring your project to life."
        actionLabel="Add Recipe"
        onAction={() => console.log("Add recipe clicked")}
      />
    </div>
  );
}
