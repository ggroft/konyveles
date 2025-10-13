import { RecipeCard } from "../recipe-card";

export default function RecipeCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <RecipeCard
        id="1"
        name="Summer Dress"
        description="A beautiful floral summer dress perfect for warm days. Features a flowing skirt and adjustable straps."
        materialCount={5}
        onEdit={(id) => console.log("Edit recipe:", id)}
        onDelete={(id) => console.log("Delete recipe:", id)}
        onView={(id) => console.log("View recipe:", id)}
      />
    </div>
  );
}
