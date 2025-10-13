import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Plus, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecipeCard } from "@/components/recipe-card";
import { RecipeFormDialog } from "@/components/recipe-form-dialog";
import { SearchBar } from "@/components/search-bar";
import { EmptyState } from "@/components/empty-state";

interface RecipeMaterial {
  materialName: string;
  quantity: number;
  unitOfMeasure: string;
}

interface Recipe {
  id: string;
  name: string;
  description: string;
  instructions: string;
  materials: RecipeMaterial[];
  imageUrl?: string;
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

//todo: remove mock functionality - materials inventory
const mockInventoryMaterials: InventoryMaterial[] = [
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

//todo: remove mock functionality - recipes
const mockRecipes: Recipe[] = [
  {
    id: "1",
    name: "Summer Dress",
    description: "A beautiful floral summer dress perfect for warm days. Features a flowing skirt and adjustable straps.",
    instructions: "1. Cut fabric according to pattern\n2. Sew bodice pieces together\n3. Attach skirt to bodice\n4. Add straps and hem",
    materials: [
      { materialName: "Floral Cotton Fabric", quantity: 3, unitOfMeasure: "yard" },
      { materialName: "Polyester Thread", quantity: 2, unitOfMeasure: "piece" },
      { materialName: "Elastic", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Buttons", quantity: 6, unitOfMeasure: "piece" },
      { materialName: "Hook and Eye Closures", quantity: 2, unitOfMeasure: "piece" },
    ],
  },
  {
    id: "2",
    name: "Tote Bag",
    description: "Sturdy canvas tote bag with inner pockets. Great for shopping or everyday use.",
    instructions: "1. Cut canvas pieces\n2. Sew side seams\n3. Add handles\n4. Reinforce stress points",
    materials: [
      { materialName: "Canvas Fabric", quantity: 1.5, unitOfMeasure: "yard" },
      { materialName: "Cotton Thread", quantity: 1, unitOfMeasure: "piece" },
      { materialName: "Interfacing", quantity: 0.5, unitOfMeasure: "yard" },
    ],
  },
  {
    id: "3",
    name: "Quilted Pillowcase",
    description: "Decorative pillowcase with quilted pattern. Adds a cozy touch to any bedroom.",
    instructions: "1. Create quilt pattern\n2. Layer batting\n3. Quilt layers together\n4. Add zipper closure",
    materials: [
      { materialName: "Cotton Print Fabric", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Solid Backing Fabric", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Batting", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Invisible Zipper", quantity: 1, unitOfMeasure: "piece" },
    ],
  },
];

export default function RecipesPage() {
  const [location, setLocation] = useLocation();
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  // Handle URL params for edit/delete actions from detail page
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const editId = params.get("edit");
    const deleteId = params.get("delete");

    if (editId) {
      const recipe = recipes.find((r) => r.id === editId);
      if (recipe) {
        setEditingRecipe(recipe);
        setIsFormOpen(true);
      }
      // Clean up URL
      window.history.replaceState({}, "", "/");
    } else if (deleteId) {
      setRecipes(recipes.filter((r) => r.id !== deleteId));
      // Clean up URL
      window.history.replaceState({}, "", "/");
    }
  }, [location]);

  const filteredRecipes = recipes.filter(
    (recipe) =>
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddRecipe = (data: {
    name: string;
    description: string;
    instructions: string;
    materials: RecipeMaterial[];
    imageUrl?: string;
  }) => {
    const newRecipe: Recipe = {
      id: Date.now().toString(),
      ...data,
    };
    setRecipes([...recipes, newRecipe]);
    setIsFormOpen(false);
    console.log("Recipe added:", newRecipe);
  };

  const handleEditRecipe = (id: string) => {
    const recipe = recipes.find((r) => r.id === id);
    if (recipe) {
      setEditingRecipe(recipe);
      setIsFormOpen(true);
    }
  };

  const handleUpdateRecipe = (data: {
    name: string;
    description: string;
    instructions: string;
    materials: RecipeMaterial[];
    imageUrl?: string;
  }) => {
    if (editingRecipe) {
      const updatedRecipe: Recipe = {
        ...editingRecipe,
        ...data,
      };
      setRecipes(
        recipes.map((r) =>
          r.id === editingRecipe.id ? updatedRecipe : r
        )
      );
      setEditingRecipe(null);
      setIsFormOpen(false);
      console.log("Recipe updated:", data);
    }
  };

  const handleDeleteRecipe = (id: string) => {
    if (confirm("Are you sure you want to delete this recipe?")) {
      setRecipes(recipes.filter((r) => r.id !== id));
      console.log("Recipe deleted:", id);
    }
  };

  const handleViewRecipe = (id: string) => {
    setLocation(`/recipes/${id}`);
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-7xl">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2">Sewing Recipes</h1>
            <p className="text-muted-foreground">
              Organize and manage all your sewing projects in one place
            </p>
          </div>
          <Button onClick={() => { setEditingRecipe(null); setIsFormOpen(true); }} data-testid="button-add-recipe">
            <Plus className="h-4 w-4 mr-2" />
            Add Recipe
          </Button>
        </div>

        {recipes.length > 0 && (
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search recipes..."
          />
        )}

        {filteredRecipes.length === 0 && searchQuery ? (
          <div className="text-center py-12 text-muted-foreground">
            No recipes found matching "{searchQuery}"
          </div>
        ) : filteredRecipes.length === 0 ? (
          <EmptyState
            icon={<Scissors className="h-8 w-8" />}
            title="No recipes yet"
            description="Get started by creating your first sewing recipe. Add details, instructions, and materials to bring your project to life."
            actionLabel="Add Recipe"
            onAction={() => setIsFormOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                id={recipe.id}
                name={recipe.name}
                description={recipe.description}
                materialCount={recipe.materials.length}
                imageUrl={recipe.imageUrl}
                onEdit={handleEditRecipe}
                onDelete={handleDeleteRecipe}
                onView={handleViewRecipe}
              />
            ))}
          </div>
        )}
      </div>

      <RecipeFormDialog
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) setEditingRecipe(null);
        }}
        materialsInventory={mockInventoryMaterials}
        initialData={editingRecipe || undefined}
        onSubmit={editingRecipe ? handleUpdateRecipe : handleAddRecipe}
      />
    </div>
  );
}
