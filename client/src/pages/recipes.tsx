import { useState } from "react";
import { useLocation } from "wouter";
import { Plus, Scissors } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { RecipeCard } from "@/components/recipe-card";
import { RecipeFormDialog } from "@/components/recipe-form-dialog";
import { SearchBar } from "@/components/search-bar";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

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

export default function RecipesPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  const { data: recipes = [], isLoading: isLoadingRecipes } = useQuery<Recipe[]>({
    queryKey: ["/api/recipes"],
  });

  const { data: inventoryMaterials = [], isLoading: isLoadingMaterials } = useQuery<Material[]>({
    queryKey: ["/api/materials"],
  });

  const addMutation = useMutation({
    mutationFn: (data: { recipe: Omit<Recipe, "id" | "materials">; materials: Omit<RecipeMaterial, "recipeId">[] }) =>
      apiRequest("POST", "/api/recipes", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      toast({ title: "Recipe added successfully" });
      setIsFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error adding recipe", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { recipe: Partial<Recipe>; materials: Omit<RecipeMaterial, "recipeId">[] | null } }) =>
      apiRequest("PATCH", `/api/recipes/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      toast({ title: "Recipe updated successfully" });
      setEditingRecipe(null);
      setIsFormOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error updating recipe", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/recipes/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      toast({ title: "Recipe deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error deleting recipe", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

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
    const { materials, ...recipe } = data;
    addMutation.mutate({ recipe, materials });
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
      const { materials, ...recipe } = data;
      updateMutation.mutate({ id: editingRecipe.id, data: { recipe, materials } });
    }
  };

  const handleDeleteRecipe = (id: string) => {
    if (confirm("Are you sure you want to delete this recipe?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleViewRecipe = (id: string) => {
    setLocation(`/recipes/${id}`);
  };

  if (isLoadingRecipes || isLoadingMaterials) {
    return (
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="text-center py-12 text-muted-foreground">
          Loading recipes...
        </div>
      </div>
    );
  }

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
            New Recipe
          </Button>
        </div>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search recipes by name or description..."
        />

        {filteredRecipes.length === 0 ? (
          <EmptyState
            icon={<Scissors className="h-12 w-12" />}
            title="No Recipes Found"
            description={searchQuery ? "Try adjusting your search terms" : "Get started by creating your first sewing recipe"}
            actionLabel="Create Recipe"
            onAction={() => { setEditingRecipe(null); setIsFormOpen(true); }}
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

        <RecipeFormDialog
          open={isFormOpen}
          onOpenChange={(open) => {
            setIsFormOpen(open);
            if (!open) setEditingRecipe(null);
          }}
          onSubmit={editingRecipe ? handleUpdateRecipe : handleAddRecipe}
          materialsInventory={inventoryMaterials}
          initialData={editingRecipe || undefined}
        />
      </div>
    </div>
  );
}
